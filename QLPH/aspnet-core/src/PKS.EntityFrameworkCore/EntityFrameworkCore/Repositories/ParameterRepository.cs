using Abp.EntityFrameworkCore;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using PKS.Models.DanhMucs.Parameters;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.Common;
using System.Threading.Tasks;

namespace PKS.EntityFrameworkCore.Repositories;

public class ParameterRepository : PKSRepositoryBase<Parameter, string>, IParameterRepository
{
    public ParameterRepository(IDbContextProvider<PKSDbContext> dbContextProvider)
        : base(dbContextProvider)
    {
    }

    public async Task<string> GetNextIDAsync(string prefix)
    {
        var dbContext = await GetDbContextAsync();
        var connection = dbContext.Database.GetDbConnection();
        if (connection.State != ConnectionState.Open)
            await connection.OpenAsync();

        using var cmd = connection.CreateCommand();
        cmd.CommandText = $"SELECT TOP 1 ParameterID FROM pks.SYS_Parameters WHERE ParameterID LIKE @prefix + '%' ORDER BY ParameterID DESC";
        var param = cmd.CreateParameter();
        param.ParameterName = "@prefix";
        param.Value = prefix;
        cmd.Parameters.Add(param);

        var result = await cmd.ExecuteScalarAsync();
        if (result == null || result == DBNull.Value)
        {
            return prefix + "001";
        }

        var lastId = result.ToString();
        var numStr = lastId.Substring(prefix.Length);
        if (int.TryParse(numStr, out int num))
        {
            return prefix + (num + 1).ToString().PadLeft(numStr.Length, '0');
        }
        return prefix + "001";
    }

    public int ExcuteProcedure(string sqlRaw)
    {
        var dbContext = GetDbContext();
        return dbContext.Database.ExecuteSqlRaw(sqlRaw);
    }

    public async Task<IEnumerable<Dictionary<string, object>>> ExecuteReaderProAsync(
        string commandText,
        CommandType commandType,
        List<SqlParameter> parameters)
    {
        var dbContext = await GetDbContextAsync();
        var connection = dbContext.Database.GetDbConnection();
        if (connection.State != ConnectionState.Open)
            await connection.OpenAsync();

        using var cmd = connection.CreateCommand();
        cmd.CommandText = commandText;
        cmd.CommandType = commandType;

        if (parameters != null)
        {
            foreach (var p in parameters)
            {
                var dbParam = cmd.CreateParameter();
                dbParam.ParameterName = p.ParameterName;
                dbParam.Value = p.Value ?? DBNull.Value;
                dbParam.Direction = p.Direction;
                if (p.DbType != DbType.Object)
                    dbParam.DbType = p.DbType;
                if (p.Size != 0)
                    dbParam.Size = p.Size;
                cmd.Parameters.Add(dbParam);
            }
        }

        var result = new List<Dictionary<string, object>>();
        using var reader = await cmd.ExecuteReaderAsync();

        while (await reader.ReadAsync())
        {
            var row = new Dictionary<string, object>();
            for (int i = 0; i < reader.FieldCount; i++)
            {
                row[reader.GetName(i)] = reader.IsDBNull(i) ? null : reader.GetValue(i);
            }
            result.Add(row);
        }

        // Sync output parameters back
        if (parameters != null)
        {
            foreach (var p in parameters)
            {
                if (p.Direction == ParameterDirection.Output || p.Direction == ParameterDirection.InputOutput)
                {
                    var matchedParam = cmd.Parameters[p.ParameterName] as DbParameter;
                    if (matchedParam != null)
                        p.Value = matchedParam.Value;
                }
            }
        }

        return result;
    }
}
