using Abp.Domain.Repositories;
using Microsoft.Data.SqlClient;
using System;
using System.Collections.Generic;
using System.Data;
using System.Threading.Tasks;

namespace PKS.Models.DanhMucs.Parameters
{
    public interface IParameterRepository : IRepository<Parameter, String>
    {
        Task<string> GetNextIDAsync(String Prefix);
        int ExcuteProcedure(String sqlRaw);
        //int ExcuteProcedureWithOutput(String sqlRaw, SqlParameter[] parameters, out string output);
        //Task<List<T>> ExecuteStoredProcedureWithRowsResult<T>(string commandText, CommandType commandType, params SqlParameter[] parameters);
        //Task<IEnumerable<Dictionary<string, object>>> ExecuteReaderAsync(string commandText, CommandType commandType, params SqlParameter[] parameters);
        Task<IEnumerable<Dictionary<string, object>>> ExecuteReaderProAsync(string commandText, CommandType commandType, List<SqlParameter> parameters);
    }
}
