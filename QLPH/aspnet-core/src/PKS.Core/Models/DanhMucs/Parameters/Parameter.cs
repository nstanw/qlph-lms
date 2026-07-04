using Abp.Domain.Entities;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PKS.Models.DanhMucs.Parameters
{
    [Table(Parameter.TableName, Schema = "pks")]
    public class Parameter : Entity<string>
    {
        [NotMapped]
        public override string Id
        {
            get { return ParameterID; }
            set { /* nothing */ }
        }

        [Key]
        [StringLength(Parameter.MaxParameterIDLength)]
        public string ParameterID { get; set; }

        [Required]
        [StringLength(Parameter.MaxParameterNameLength)]
        public string ParameterName { get; set; }

        [StringLength(Parameter.MaxParameterContentLength)]
        public string ParameterContent { get; set; }

        public const int MaxParameterIDLength = 100;
        public const int MaxParameterNameLength = 500;
        public const int MaxParameterContentLength = 1000;

        public const int MaParameterPadLength = 3;


        public const string TableName = "SYS_Parameters";
        public const string ColumnID = "ParameterID";
    }
}
