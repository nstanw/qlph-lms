using AlanJuden.MvcReportViewer;
using System;
using System.Net;
using Microsoft.AspNetCore.Http;
using System.Linq;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using Abp.UI;
using Microsoft.Data.SqlClient;
using PKS.Models.DanhMucs.Parameters;
using PKS.Report.Dto;
using PKS.Reports.Dto;
using PKS.DTO;
using System.Security;
using System.Text;
using System.Xml.Linq;

namespace PKS.Reports
{
    // [ApiExplorerSettings(IgnoreApi = true)]
    public class ReportAppService : PKSAppServiceBase, IReportAppService
    {
        private readonly IParameterRepository _parameterRepository;
        public ReportAppService(IParameterRepository parameterRepository)
        {
            _parameterRepository = parameterRepository;
        }

        private string GetEnvConfig(string key, string defaultValue = "")
        {
            var value = Environment.GetEnvironmentVariable(key);
            return string.IsNullOrWhiteSpace(value) ? defaultValue : value.Trim();
        }

        protected ICredentials NetworkCredentials
        {
            get
            {
                var useDefaultCredentials = GetEnvConfig("PKS_REPORT_USE_DEFAULT_CREDENTIALS", "false")
                    .Equals("true", StringComparison.OrdinalIgnoreCase);

                if (useDefaultCredentials)
                {
                    return CredentialCache.DefaultNetworkCredentials;
                }

                var username = GetEnvConfig("PKS_REPORT_USERNAME", "WIN-MKJ8D3E2Q0I\\Administrator");
                var password = GetEnvConfig("PKS_REPORT_PASSWORD", "Tuan@nh95");
                var domain = GetEnvConfig("PKS_REPORT_DOMAIN");

                if (!string.IsNullOrWhiteSpace(domain))
                {
                    return new NetworkCredential(username, password, domain);
                }

                return new NetworkCredential(username, password);
            }
        }

        protected string ReportServerUrl
        {
            get
            {
                return GetEnvConfig("PKS_REPORT_SERVER_URL", "http://113.167.209.20:2222/reportserver");
            }
        }

        /// <summary>
        /// This indicates whether or not to replace image urls from your report server to image urls on your local site to act as a proxy
        /// *useful if your report server is not accessible publicly*
        /// </summary>

        protected virtual bool UseCustomReportImagePath { get { return false; } }
        protected virtual bool AjaxLoadInitialReport { get { return true; } }
        protected virtual System.Text.Encoding Encoding { get { return System.Text.Encoding.UTF8; } }

        protected virtual string ReportImagePath
        {
            get
            {
                return "/Report/ReportImage/?originalPath={0}";
            }
        }

        protected virtual string ClientCredentialTypeName
        {
            get
            {
                return GetEnvConfig("PKS_REPORT_CLIENT_CREDENTIAL_TYPE", "Ntlm");
            }
        }

        private string CredentialDebugMode
        {
            get
            {
                var useDefaultCredentials = GetEnvConfig("PKS_REPORT_USE_DEFAULT_CREDENTIALS", "false")
                    .Equals("true", StringComparison.OrdinalIgnoreCase);
                if (useDefaultCredentials)
                {
                    return "DefaultNetworkCredentials";
                }

                var username = GetEnvConfig("PKS_REPORT_USERNAME", "WIN-MKJ8D3E2Q0I\\Administrator");
                var domain = GetEnvConfig("PKS_REPORT_DOMAIN");
                return string.IsNullOrWhiteSpace(domain) ? $"ExplicitUser:{username}" : $"ExplicitUser:{domain}\\{username}";
            }
        }

        protected virtual int? Timeout
        {
            get
            {
                return null;
            }
        }
        public ReportResultDto ViewReportPage(ReportInput input)
        {
            var parameters = new Dictionary<string, string>();
            foreach (var para in input.parameters)
            {
                parameters.Add(para.Key, para.Value.ToString());
            }
            var model = this.GetReportViewerModel(parameters);
            model.ViewMode = ReportViewModes.View;
            model.ReportPath = input.reportPath;

            Logger.Info($"[ReportDebug] Action=ViewReportPage; ServerUrl={model.ServerUrl}; ClientCredentialTypeName={ClientCredentialTypeName}; CredentialMode={CredentialDebugMode}; ReportPath={model.ReportPath}; ParameterCount={parameters.Count}");

            var contentData = ReportServiceHelpers.ExportReportToFormat(model, ReportFormats.Html4_0, input.page, input.page);
            var content = model.Encoding.GetString(contentData.ReportData);
            content = content.Replace("&lt;div&gt;", "<div style='text-align: justify;'>");
            content = content.Replace("&lt;/div&gt;", "</div>");
            content = content.Replace("overflow-x", "overflow");
            content = content.Replace("overflow:auto;HEIGHT:100%;WIDTH:100%;direction:ltr", "HEIGHT:100%;WIDTH:100%;direction:ltr;");
            if (model.UseCustomReportImagePath && model.ReportImagePath.HasValue())
            {
                content = ReportServiceHelpers.ReplaceImageUrls(model, content);
            }
            return new ReportResultDto()
            {
                CurrentPage = contentData.CurrentPage,
                Content = content,
                TotalPages = contentData.TotalPages
            };
        }
        public String PrintReportHtml(ReportInput input)
        {
            var parameters = new Dictionary<string, string>();
            foreach (var para in input.parameters)
            {
                parameters.Add(para.Key, para.Value.ToString());
            }

            var model = this.GetReportViewerModel(parameters);
            model.ViewMode = ReportViewModes.Export;
            model.ReportPath = input.reportPath;

            Logger.Info($"[ReportDebug] Action=PrintReportHtml; ServerUrl={model.ServerUrl}; ClientCredentialTypeName={ClientCredentialTypeName}; CredentialMode={CredentialDebugMode}; ReportPath={model.ReportPath}; ParameterCount={parameters.Count}");

            string content;
            try
            {
                var contentData = ReportServiceHelpers.ExportReportToFormat(model, ReportFormats.Html4_0);
                content = model.Encoding.GetString(contentData.ReportData);
                content = ReportServiceHelpers.ReplaceImageUrls(model, content);
            }
            catch (Exception ex)
            {
                Logger.Warn($"[ReportDebug] PrintReportHtml fallback to SOAP execution due to error: {ex.Message}");
                var rawData = RenderViaSoapExecution(input.reportPath, parameters, "HTML4.0");
                content = model.Encoding.GetString(rawData);
            }

            content = content.Replace("&lt;div&gt;", "<div style='text-align: justify;'>");
            content = content.Replace("&lt;/div&gt;", "</div>");
            content = content.Replace("overflow-x", "overflow");

            if (model.UseCustomReportImagePath && model.ReportImagePath.HasValue())
            {
                content = ReportServiceHelpers.ReplaceImageUrls(model, content);
            }
            return content;
        }
        public FileContentResult ExportReport(ReportInput input)
        {
            var parameters = new Dictionary<string, string>();
            foreach (var para in input.parameters)
            {
                parameters.Add(para.Key, para.Value.ToString());
            }
            var model = this.GetReportViewerModel(parameters);
            model.ViewMode = ReportViewModes.Export;
            model.ReportPath = input.reportPath;

            Logger.Info($"[ReportDebug] Action=ExportReport; ServerUrl={model.ServerUrl}; ClientCredentialTypeName={ClientCredentialTypeName}; CredentialMode={CredentialDebugMode}; ReportPath={model.ReportPath}; ParameterCount={parameters.Count}");

            var extension = "";
            switch (input.format.ToUpper())
            {
                case "CSV":
                    input.format = "CSV";
                    extension = ".csv";
                    break;

                case "MHTML":
                    input.format = "MHTML";
                    extension = ".mht";
                    break;

                case "PDF":
                    input.format = "PDF";
                    extension = ".pdf";
                    break;

                case "TIFF":
                    input.format = "IMAGE";
                    extension = ".tif";
                    break;

                case "XML":
                    input.format = "XML";
                    extension = ".xml";
                    break;

                case "WORDOPENXML":
                    input.format = "WORDOPENXML";
                    extension = ".docx";
                    break;

                case "EXCELOPENXML":
                default:
                    input.format = "EXCELOPENXML";
                    extension = ".xlsx";
                    break;
            }
            byte[] reportData;
            string mimeType;
            try
            {
                var contentData = ReportServiceHelpers.ExportReportToFormat(model, input.format);
                reportData = contentData.ReportData;
                mimeType = contentData.MimeType;
            }
            catch (Exception ex)
            {
                Logger.Warn($"[ReportDebug] ExportReport fallback to SOAP execution due to error: {ex.Message}");
                reportData = RenderViaSoapExecution(input.reportPath, parameters, input.format);
                mimeType = GetMimeTypeByFormat(input.format);
            }
            var filename = input.reportPath;
            if (filename.Contains("/"))
            {
                filename = filename.Substring(filename.LastIndexOf("/"));
                filename = filename.Replace("/", "");
            }
            filename = filename + extension;
            return new FileContentResult(reportData, mimeType);
        }

        public FileContentResult GetExportReport(ReportInput input)
        {
            var parameters = new Dictionary<string, string>();
            foreach (var para in input.parameters)
            {
                parameters.Add(para.Key, para.Value.ToString());
            }
            var model = this.GetReportViewerModel(parameters);
            model.ViewMode = ReportViewModes.Export;
            model.ReportPath = input.reportPath;
            if (input.ParameterValue1 != null)
            {
                model.AddParameter(input.ParameterName1, input.ParameterValue1);
            }

            Logger.Info($"[ReportDebug] Action=GetExportReport; ServerUrl={model.ServerUrl}; ClientCredentialTypeName={ClientCredentialTypeName}; CredentialMode={CredentialDebugMode}; ReportPath={model.ReportPath}; ParameterCount={parameters.Count}");
            var extension = "";
            switch (input.format.ToUpper())
            {
                case "CSV":
                    input.format = "CSV";
                    extension = ".csv";
                    break;

                case "MHTML":
                    input.format = "MHTML";
                    extension = ".mht";
                    break;

                case "PDF":
                    input.format = "PDF";
                    extension = ".pdf";
                    break;

                case "TIFF":
                    input.format = "IMAGE";
                    extension = ".tif";
                    break;

                case "XML":
                    input.format = "XML";
                    extension = ".xml";
                    break;

                case "WORDOPENXML":
                    input.format = "WORDOPENXML";
                    extension = ".docx";
                    break;

                case "EXCELOPENXML":
                default:
                    input.format = "EXCELOPENXML";
                    extension = ".xlsx";
                    break;
            }

            var contentData = ReportServiceHelpers.ExportReportToFormat(model, input.format);

            var filename = input.reportPath;
            if (filename.Contains("/"))
            {
                filename = filename.Substring(filename.LastIndexOf("/"));
                filename = filename.Replace("/", "");
            }

            filename = filename + extension;


            return new FileContentResult(contentData.ReportData, contentData.MimeType);
        }
        protected ReportViewerModel GetReportViewerModel(IDictionary<string, string> parameters)
        {
            var model = new ReportViewerModel();
            model.AjaxLoadInitialReport = this.AjaxLoadInitialReport;
            var clientCredentialTypeProperty = model.GetType().GetProperty("ClientCredentialType");
            if (clientCredentialTypeProperty != null
                && clientCredentialTypeProperty.PropertyType.IsEnum
                && !string.IsNullOrWhiteSpace(this.ClientCredentialTypeName))
            {
                try
                {
                    var clientCredentialType = Enum.Parse(clientCredentialTypeProperty.PropertyType, this.ClientCredentialTypeName, true);
                    clientCredentialTypeProperty.SetValue(model, clientCredentialType);
                }
                catch (Exception ex)
                {
                    Logger.Warn($"[ReportDebug] Invalid PKS_REPORT_CLIENT_CREDENTIAL_TYPE='{this.ClientCredentialTypeName}'. Skip set ClientCredentialType. {ex.Message}");
                }
            }
            model.Credentials = this.NetworkCredentials;
            model.EnablePaging = true;
            model.Encoding = this.Encoding;
            model.ServerUrl = this.ReportServerUrl;
            model.ReportImagePath = this.ReportImagePath;
            model.Timeout = this.Timeout;
            model.UseCustomReportImagePath = this.UseCustomReportImagePath;
            foreach (var item in parameters)
            {
                model.AddParameter(item.Key, item.Value);
            }
            return model;
        }

        private string ReportExecutionUrl
        {
            get
            {
                return ReportServerUrl.TrimEnd('/') + "/ReportExecution2005.asmx";
            }
        }

        private string EscapeXml(string value)
        {
            return SecurityElement.Escape(value ?? string.Empty);
        }

        private string BuildSoapEnvelope(string body, string executionId = null)
        {
            var header = string.IsNullOrWhiteSpace(executionId)
                ? string.Empty
                : $"<soap:Header><ExecutionHeader xmlns=\"http://schemas.microsoft.com/sqlserver/2005/06/30/reporting/reportingservices\"><ExecutionID>{EscapeXml(executionId)}</ExecutionID></ExecutionHeader></soap:Header>";

            return $"<?xml version=\"1.0\" encoding=\"utf-8\"?><soap:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xmlns:xsd=\"http://www.w3.org/2001/XMLSchema\" xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\">{header}<soap:Body>{body}</soap:Body></soap:Envelope>";
        }

        private string SendSoapRequest(string soapAction, string body, string executionId = null)
        {
            var request = (HttpWebRequest)WebRequest.Create(ReportExecutionUrl);
            request.Method = "POST";
            request.ContentType = "text/xml; charset=utf-8";
            request.Headers.Add("SOAPAction", soapAction);
            request.Credentials = NetworkCredentials;
            request.PreAuthenticate = true;

            var payload = Encoding.UTF8.GetBytes(BuildSoapEnvelope(body, executionId));
            request.ContentLength = payload.Length;

            using (var stream = request.GetRequestStream())
            {
                stream.Write(payload, 0, payload.Length);
            }

            using (var response = (HttpWebResponse)request.GetResponse())
            using (var reader = new System.IO.StreamReader(response.GetResponseStream()))
            {
                return reader.ReadToEnd();
            }
        }

        private byte[] RenderViaSoapExecution(string reportPath, IDictionary<string, string> parameters, string format)
        {
            var loadBody = $"<LoadReport xmlns=\"http://schemas.microsoft.com/sqlserver/2005/06/30/reporting/reportingservices\"><Report>{EscapeXml(reportPath)}</Report></LoadReport>";
            var loadResponse = SendSoapRequest("http://schemas.microsoft.com/sqlserver/2005/06/30/reporting/reportingservices/LoadReport", loadBody);

            var loadDoc = XDocument.Parse(loadResponse);
            var executionId = loadDoc.Descendants().FirstOrDefault(x => x.Name.LocalName == "ExecutionID")?.Value;
            if (string.IsNullOrWhiteSpace(executionId))
            {
                throw new UserFriendlyException("Không lấy được ExecutionID từ SSRS.");
            }

            if (parameters != null && parameters.Count > 0)
            {
                var paramsXml = string.Join(string.Empty, parameters.Select(p => $"<ParameterValue><Name>{EscapeXml(p.Key)}</Name><Value>{EscapeXml(p.Value)}</Value></ParameterValue>"));
                var setParamsBody = $"<SetExecutionParameters xmlns=\"http://schemas.microsoft.com/sqlserver/2005/06/30/reporting/reportingservices\"><Parameters>{paramsXml}</Parameters><ParameterLanguage>en-US</ParameterLanguage></SetExecutionParameters>";
                SendSoapRequest("http://schemas.microsoft.com/sqlserver/2005/06/30/reporting/reportingservices/SetExecutionParameters", setParamsBody, executionId);
            }

            var renderBody = $"<Render xmlns=\"http://schemas.microsoft.com/sqlserver/2005/06/30/reporting/reportingservices\"><Format>{EscapeXml(format)}</Format><DeviceInfo></DeviceInfo></Render>";
            var renderResponse = SendSoapRequest("http://schemas.microsoft.com/sqlserver/2005/06/30/reporting/reportingservices/Render", renderBody, executionId);
            var renderDoc = XDocument.Parse(renderResponse);
            var resultBase64 = renderDoc.Descendants().FirstOrDefault(x => x.Name.LocalName == "Result")?.Value;

            if (string.IsNullOrWhiteSpace(resultBase64))
            {
                throw new UserFriendlyException("Không nhận được dữ liệu render từ SSRS.");
            }

            return Convert.FromBase64String(resultBase64);
        }

        private string GetMimeTypeByFormat(string format)
        {
            switch (format?.ToUpper())
            {
                case "CSV": return "text/csv";
                case "MHTML": return "message/rfc822";
                case "PDF": return "application/pdf";
                case "IMAGE": return "image/tiff";
                case "XML": return "application/xml";
                case "WORDOPENXML": return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
                case "EXCELOPENXML":
                default:
                    return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            }
        }
        private string _getRequestValue(HttpRequest request, string key)
        {
            if (request.Query != null && request.Query.Keys != null && request.Query.Keys.Contains(key))
            {
                var values = request.Query[key].ToSafeString().Split(',');
                if (values != null && values.Count() > 0)
                {
                    return values[0].ToSafeString();
                }
            }
            try
            {
                if (request.Form != null && request.Form.Keys != null && request.Form.Keys.Contains(key))
                {
                    return request.Form[key].ToSafeString();
                }
            }
            catch
            {
                //No need to throw errors, just no Form was passed in and it's unhappy about that
            }

            return String.Empty;
        }
        private async Task<List<SqlParameter>> GetParametersFromFilterRequest(ReportParameterInput input)
        {
            var currentPage = (input.start - 1) / (input.limit) + 1;
            var paramesters = new List<SqlParameter>();
            paramesters.Add(new SqlParameter("PAGESIZE", input.limit ?? 20));
            paramesters.Add(new SqlParameter("CURENTPAGE", currentPage));
            paramesters.Add(new SqlParameter("SEARCHSTRING", input.q));
            if (input.filter != null)
            {
                var filters = JsonConvert.DeserializeObject<List<FilterDto>>(input.filter);
                foreach (var filter in filters)
                {
                    if (filter.Value != null)
                        switch (filter.Property.ToLower().Trim())
                        {
                            case "makh":
                                var makh = (string)filter.Value;
                                paramesters.Add(new SqlParameter("MAKH", makh));
                                break;
                            case "manv":
                                var manv = (string)filter.Value;
                                paramesters.Add(new SqlParameter("MANV", manv));
                                break;
                            case "diachi":
                                var diachi = (string)filter.Value;
                                paramesters.Add(new SqlParameter("DIACHI", diachi));
                                break;
                            case "nam":
                                var nam = Convert.ToInt32(filter.Value);
                                paramesters.Add(new SqlParameter("NAM", nam));
                                break;
                            case "thang":
                                var thang = Convert.ToInt32(filter.Value);
                                paramesters.Add(new SqlParameter("THANG", thang));
                                break;
                            case "datefilter":
                                {
                                    try
                                    {
                                        var ngaydks = ((JArray)filter.Value);
                                        if (ngaydks.Count() == 2)
                                        {
                                            paramesters.Add(new SqlParameter("TUNGAY", ((DateTime)ngaydks.First()).AddHours(7).Date));
                                            paramesters.Add(new SqlParameter("DENNGAY", ((DateTime)ngaydks.ElementAt(1)).AddHours(7).Date));
                                        }
                                    }
                                    catch (Exception)
                                    {

                                    }
                                    break;
                                }
                        }
                }
            }
            return await Task.FromResult(paramesters);
        }
        public async Task<PagedResultTotalDto<Dictionary<string, object>>> GetReportData(ReportParameterInput input)
        {
            try
            {
                var ItemCount = new SqlParameter("@ItemCount", "")
                {
                    Direction = System.Data.ParameterDirection.Output,
                    DbType = System.Data.DbType.Int32
                };
                var queryparams = await GetParametersFromFilterRequest(input);
                queryparams.Add(ItemCount);
                var data = await _parameterRepository.ExecuteReaderProAsync(input.ProceduceName
                   , System.Data.CommandType.StoredProcedure
                   , queryparams
               );
                var ItemCountRes = Convert.ToInt32(ItemCount.Value);
                return new PagedResultTotalDto<Dictionary<string, object>>(ItemCountRes, (IReadOnlyList<Dictionary<string, object>>)data);
            }
            catch (Exception ex)
            {

                throw new UserFriendlyException("Đã có lỗi xảy ra", ex);
            }
        }
        [HttpPost]
        public async Task<PagedResultTotalDto<Dictionary<string, object>>> GetReportDataNoCount(ReportInput input)
        {
            var parameters = new List<SqlParameter>();
            foreach (var para in input.parameters)
            {
                parameters.Add(new SqlParameter(para.Key, para.Value));
            }
            var data = await _parameterRepository.ExecuteReaderProAsync(input.reportPath
                , System.Data.CommandType.StoredProcedure
                , parameters
            );
            return new PagedResultTotalDto<Dictionary<string, object>>(1, (IReadOnlyList<Dictionary<string, object>>)data);
        }
    }
}
