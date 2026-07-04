using PKS.DTO;
using System;
using System.Collections.Generic;
using System.Text;

namespace PKS.Reports.Dto
{
    public class ReportParameterInput : InputGetAllDto
    {
        public DateTime? fromDate { get; set; }
        public DateTime? toDate { get; set; }
        public string maKH { get; set; }
        public string diaChi { get; set; }
        public string ProceduceName { get; set; }
    }
}
