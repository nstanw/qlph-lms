using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities;

namespace PKS.Entities.Views
{
    [Table("ViewHangChos", Schema = "bsh")]
    public class ViewHangCho : Entity<int>
    {
        [Key]
        public int LichHenId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => LichHenId;
            set { /* nothing */ }
        }

        public DateTime NgayHen { get; set; }
        public TimeSpan GioHen { get; set; }
        public string TTPL { get; set; }
        public string TTLT { get; set; }
        public string TTBS { get; set; }
        public string TTTT { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public int? Tuoi { get; set; }
        public string LyDoKham { get; set; }
        public string CotHangCho { get; set; }
        public int? ThoiGianChoPhut { get; set; }
    }
}
