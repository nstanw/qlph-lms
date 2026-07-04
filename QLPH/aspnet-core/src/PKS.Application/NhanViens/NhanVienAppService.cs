using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Abp.Application.Services;
using Abp.Domain.Repositories;
using Microsoft.EntityFrameworkCore;
using PKS.Authorization.Users;
using PKS.DTO;

namespace PKS.NhanViens
{
    public class ViewNhanVienMockDto
    {
        public int Id { get; set; }
        public long UserID { get; set; }
        public string MaNhanVien { get; set; }
        public string UserName { get; set; }
        public string HoVaTen { get; set; }
        public string Mapb { get; set; }
        public bool IsTruongPhong { get; set; }
        public string TenPhongBan { get; set; }
        public bool IsNhanVienCongTy { get; set; }
        public string LastModificationTime { get; set; }
        public bool Retire { get; set; }
    }

    public class UpdateRoleOfUserMockInput
    {
        public long UserId { get; set; }
        public List<string> RoleNames { get; set; }
    }

    public class GetNhanVienMockInput
    {
        public long Id { get; set; }
    }

    public class UpdateInfoNhanVienMockInput
    {
        public long Id { get; set; }
        public string HoVaTen { get; set; }
        public string Mapb { get; set; }
        public int MaViTriLamViec { get; set; }
        public string ViTriLamViec { get; set; }
        public bool Retire { get; set; }
    }

    public class NhanVienAppService : PKSAppServiceBase, IApplicationService
    {
        private readonly IRepository<User, long> _userRepository;
        private readonly UserManager _userManager;

        public NhanVienAppService(
            IRepository<User, long> userRepository,
            UserManager userManager)
        {
            _userRepository = userRepository;
            _userManager = userManager;
        }

        public async Task<ViewNhanVienMockDto> Get(GetNhanVienMockInput input)
        {
            var u = await _userRepository.FirstOrDefaultAsync(input.Id);
            if (u == null) return null;

            return new ViewNhanVienMockDto
            {
                Id = (int)u.Id,
                UserID = u.Id,
                MaNhanVien = "NV" + u.Id.ToString("D3"),
                UserName = u.UserName,
                HoVaTen = u.FullName,
                Mapb = u.Id % 2 == 0 ? "PB01" : "PB02",
                IsTruongPhong = u.UserName == "admin",
                TenPhongBan = u.Id % 2 == 0 ? "Phòng Ban Giám Hiệu" : "Phòng Đào Tạo",
                IsNhanVienCongTy = true,
                LastModificationTime = u.LastModificationTime?.ToString("yyyy-MM-dd HH:mm:ss"),
                Retire = false
            };
        }

        public async Task<PagedResultTotalDto<ViewNhanVienMockDto>> GetAllViewNhanVien(InputGetAllDto input)
        {
            var query = _userRepository.GetAll();

            if (!string.IsNullOrEmpty(input.q))
            {
                query = query.Where(u => u.UserName.Contains(input.q) || u.Name.Contains(input.q) || u.Surname.Contains(input.q));
            }

            var totalCount = await query.CountAsync();

            if (input.start.HasValue)
                query = query.Skip(input.start.Value);
            if (input.limit.HasValue)
                query = query.Take(input.limit.Value);

            var users = await query.ToListAsync();

            var list = users.Select((u, index) => new ViewNhanVienMockDto
            {
                Id = (int)u.Id,
                UserID = u.Id,
                MaNhanVien = "NV" + u.Id.ToString("D3"),
                UserName = u.UserName,
                HoVaTen = u.FullName,
                Mapb = u.Id % 2 == 0 ? "PB01" : "PB02",
                IsTruongPhong = u.UserName == "admin",
                TenPhongBan = u.Id % 2 == 0 ? "Phòng Ban Giám Hiệu" : "Phòng Đào Tạo",
                IsNhanVienCongTy = true,
                LastModificationTime = u.LastModificationTime?.ToString("yyyy-MM-dd HH:mm:ss"),
                Retire = false
            }).ToList();

            return new PagedResultTotalDto<ViewNhanVienMockDto>(totalCount, list);
        }

        public async Task<List<string>> GetRoleNames(long userId)
        {
            var user = await _userManager.GetUserByIdAsync(userId);
            var roles = await _userManager.GetRolesAsync(user);
            return roles.ToList();
        }

        public async Task<bool> UpdateRoleOfUser(UpdateRoleOfUserMockInput input)
        {
            var user = await _userManager.GetUserByIdAsync(input.UserId);
            if (user == null)
            {
                return false;
            }

            // Lấy danh sách roles hiện tại của user
            var currentRoles = await _userManager.GetRolesAsync(user);

            // Xóa các roles cũ không nằm trong danh sách mới
            foreach (var role in currentRoles)
            {
                if (!input.RoleNames.Contains(role))
                {
                    await _userManager.RemoveFromRoleAsync(user, role);
                }
            }

            // Thêm các roles mới chưa có
            foreach (var role in input.RoleNames)
            {
                if (!currentRoles.Contains(role))
                {
                    await _userManager.AddToRoleAsync(user, role);
                }
            }

            return true;
        }

        public async Task<bool> UpdateInfoNhanVien(UpdateInfoNhanVienMockInput input)
        {
            var user = await _userRepository.FirstOrDefaultAsync(input.Id);
            if (user == null) return false;

            if (!string.IsNullOrEmpty(input.HoVaTen))
            {
                var names = input.HoVaTen.Split(' ', 2);
                user.Name = names[0];
                user.Surname = names.Length > 1 ? names[1] : names[0];
                await _userRepository.UpdateAsync(user);
            }

            return true;
        }
    }
}
