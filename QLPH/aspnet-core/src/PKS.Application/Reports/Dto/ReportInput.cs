using System;
using System.Collections.Generic;
using System.Text;

namespace PKS.Reports.Dto
{
   public  class ReportInput
    {
        public string reportPath { get; set; }
        public int? page { get; set; }
        public string format { get; set; }
        public IDictionary<string, object> parameters { get; set; }

        public string ParameterName1 { get; set; }
        public string ParameterValue1 { get; set; }
    }
}
