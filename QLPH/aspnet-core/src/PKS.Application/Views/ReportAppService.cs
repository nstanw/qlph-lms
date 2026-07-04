using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Abp.Application.Services;
using Abp.Authorization;
using Abp.Domain.Repositories;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using PKS.DTO;
using PKS.Entities.Views;
using PKS.Views.Dto;

namespace PKS.Views
{
    [AbpAuthorize]
    public class ReportAppService : PKSAppServiceBase, IApplicationService
    {
        private readonly IRepository<ViewLichHenTrongNgay> _viewLichHenTrongNgayRepository;
        private readonly IRepository<ViewHangCho> _viewHangChoRepository;
        private readonly IRepository<ViewPhieuKhamDayDu> _viewPhieuKhamDayDuRepository;
        private readonly IRepository<ViewThanhToan> _viewThanhToanRepository;
        private readonly IRepository<ViewHoSoBenhNhan> _viewHoSoBenhNhanRepository;

        public ReportAppService(
            IRepository<ViewLichHenTrongNgay> viewLichHenTrongNgayRepository,
            IRepository<ViewHangCho> viewHangChoRepository,
            IRepository<ViewPhieuKhamDayDu> viewPhieuKhamDayDuRepository,
            IRepository<ViewThanhToan> viewThanhToanRepository,
            IRepository<ViewHoSoBenhNhan> viewHoSoBenhNhanRepository)
        {
            _viewLichHenTrongNgayRepository = viewLichHenTrongNgayRepository;
            _viewHangChoRepository = viewHangChoRepository;
            _viewPhieuKhamDayDuRepository = viewPhieuKhamDayDuRepository;
            _viewThanhToanRepository = viewThanhToanRepository;
            _viewHoSoBenhNhanRepository = viewHoSoBenhNhanRepository;
        }

        public PagedResultTotalDto<ViewLichHenTrongNgayDto> GetAllLichHenTrongNgay(InputGetAllDto input)
        {
            var tasks = _viewLichHenTrongNgayRepository.GetAll();

            if (!string.IsNullOrEmpty(input.q))
            {
                tasks = tasks.Where(d => d.HoTen.Contains(input.q) || d.SoDienThoai.Contains(input.q));
            }

            if (input.filter != null)
            {
                var filters = JsonConvert.DeserializeObject<List<FilterDto>>(input.filter);
                foreach (var filter in filters)
                {
                    var eq = filter.Operator;
                    if (filter.Value != null)
                        switch (filter.Property.ToLower().Trim())
                        {
                            case "ngayhen":
                                if (DateTime.TryParse(filter.Value.ToString(), out DateTime ngayHen))
                                    tasks = eq == "neq"
                                        ? tasks.Where(d => d.NgayHen != ngayHen)
                                        : tasks.Where(d => d.NgayHen == ngayHen);
                                break;
                            case "ttpl":
                                var ttpl = filter.Value.ToString();
                                tasks = eq == "neq"
                                    ? tasks.Where(d => d.TTPL != ttpl)
                                    : tasks.Where(d => d.TTPL == ttpl);
                                break;
                            case "ttlt":
                                var ttlt = filter.Value.ToString();
                                tasks = eq == "neq"
                                    ? tasks.Where(d => d.TTLT != ttlt)
                                    : tasks.Where(d => d.TTLT == ttlt);
                                break;
                            case "ttbs":
                                var ttbs = filter.Value.ToString();
                                tasks = eq == "neq"
                                    ? tasks.Where(d => d.TTBS != ttbs)
                                    : tasks.Where(d => d.TTBS == ttbs);
                                break;
                            case "tttt":
                                var tttt = filter.Value.ToString();
                                tasks = eq == "neq"
                                    ? tasks.Where(d => d.TTTT != tttt)
                                    : tasks.Where(d => d.TTTT == tttt);
                                break;
                        }
                }
            }

            tasks = tasks.OrderBy(d => d.NgayHen).ThenBy(d => d.GioHen);
            var totalCount = tasks.Count();

            if (input.start.HasValue)
                tasks = tasks.Skip(input.start.Value);
            if (input.limit.HasValue)
                tasks = tasks.Take(input.limit.Value);

            var list = ObjectMapper.Map<List<ViewLichHenTrongNgayDto>>(tasks.ToList());
            return new PagedResultTotalDto<ViewLichHenTrongNgayDto>(totalCount, list);
        }

        public PagedResultTotalDto<ViewHangChoDto> GetAllHangCho(InputGetAllDto input)
        {
            var tasks = _viewHangChoRepository.GetAll()
                .Where(d => d.TTBS == "TT_P"); // Chỉ lấy những người đang chờ khám (TTBS = TT_P)

            if (input.filter != null)
            {
                var filters = JsonConvert.DeserializeObject<List<FilterDto>>(input.filter);
                foreach (var filter in filters)
                {
                    var eq = filter.Operator;
                    if (filter.Value != null)
                        switch (filter.Property.ToLower().Trim())
                        {
                            case "cothangcho":
                                var cot = filter.Value.ToString();
                                tasks = eq == "neq"
                                    ? tasks.Where(d => d.CotHangCho != cot)
                                    : tasks.Where(d => d.CotHangCho == cot);
                                break;
                        }
                }
            }

            tasks = tasks.OrderByDescending(d => d.ThoiGianChoPhut);
            var totalCount = tasks.Count();

            if (input.start.HasValue)
                tasks = tasks.Skip(input.start.Value);
            if (input.limit.HasValue)
                tasks = tasks.Take(input.limit.Value);

            var list = ObjectMapper.Map<List<ViewHangChoDto>>(tasks.ToList());
            return new PagedResultTotalDto<ViewHangChoDto>(totalCount, list);
        }

        public async Task<ViewPhieuKhamDayDuDto> GetPhieuKhamDayDu(int phieuKhamId)
        {
            var data = await _viewPhieuKhamDayDuRepository.FirstOrDefaultAsync(v => v.PhieuKhamId == phieuKhamId);
            return ObjectMapper.Map<ViewPhieuKhamDayDuDto>(data);
        }

        public PagedResultTotalDto<ViewHoSoBenhNhanDto> GetAllHoSoBenhNhan(InputGetAllDto input)
        {
            var tasks = _viewHoSoBenhNhanRepository.GetAll();

            if (input.filter != null)
            {
                var filters = JsonConvert.DeserializeObject<List<FilterDto>>(input.filter);
                foreach (var filter in filters)
                {
                    var eq = filter.Operator;
                    if (filter.Value != null)
                        switch (filter.Property.ToLower().Trim())
                        {
                            case "khachhangid":
                                if (int.TryParse(filter.Value.ToString(), out int khId))
                                    tasks = tasks.Where(d => d.KhachHangId == khId);
                                break;
                        }
                }
            }

            tasks = tasks.OrderByDescending(d => d.NgayHen);
            var totalCount = tasks.Count();

            if (input.start.HasValue)
                tasks = tasks.Skip(input.start.Value);
            if (input.limit.HasValue)
                tasks = tasks.Take(input.limit.Value);

            var list = ObjectMapper.Map<List<ViewHoSoBenhNhanDto>>(tasks.ToList());
            return new PagedResultTotalDto<ViewHoSoBenhNhanDto>(totalCount, list);
        }

        public PagedResultTotalDto<ViewThanhToanDto> GetAllThanhToan(InputGetAllDto input)
        {
            var tasks = _viewThanhToanRepository.GetAll();

            if (!string.IsNullOrEmpty(input.q))
            {
                tasks = tasks.Where(d => d.HoTen.Contains(input.q) || d.SoDienThoai.Contains(input.q));
            }

            if (input.filter != null)
            {
                var filters = JsonConvert.DeserializeObject<List<FilterDto>>(input.filter);
                foreach (var filter in filters)
                {
                    if (filter.Value != null)
                        switch (filter.Property.ToLower().Trim())
                        {
                            case "trangthai":
                                var tt = filter.Value.ToString();
                                tasks = tasks.Where(d => d.TrangThai == tt);
                                break;
                        }
                }
            }

            tasks = tasks.OrderByDescending(d => d.ThanhToanId);
            var totalCount = tasks.Count();

            if (input.start.HasValue)
                tasks = tasks.Skip(input.start.Value);
            if (input.limit.HasValue)
                tasks = tasks.Take(input.limit.Value);

            var list = ObjectMapper.Map<List<ViewThanhToanDto>>(tasks.ToList());
            return new PagedResultTotalDto<ViewThanhToanDto>(totalCount, list);
        }
    }
}
