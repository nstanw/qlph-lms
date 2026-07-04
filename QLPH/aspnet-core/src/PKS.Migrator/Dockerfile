FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build

WORKDIR /src
COPY ["src/PKS.Migrator/PKS.Migrator.csproj", "src/PKS.Migrator/"]
COPY ["src/PKS.EntityFrameworkCore/PKS.EntityFrameworkCore.csproj", "src/PKS.EntityFrameworkCore/"]
COPY ["src/PKS.Core/PKS.Core.csproj", "src/PKS.Core/"]
COPY ["src/PKS.Application/PKS.Application.csproj", "src/PKS.Application/"]
WORKDIR "/src/src/PKS.Migrator"
RUN dotnet restore

WORKDIR /src
COPY ["src/PKS.Migrator", "src/PKS.Migrator"]
COPY ["src/PKS.EntityFrameworkCore", "src/PKS.EntityFrameworkCore"]
COPY ["src/PKS.Core", "src/PKS.Core"]
COPY ["src/PKS.Application", "src/PKS.Application"]
WORKDIR "/src/src/PKS.Migrator"
RUN dotnet publish -c Release -o /publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:9.0
WORKDIR /app
COPY --from=build /publish .
ENTRYPOINT ["dotnet", "PKS.Migrator.dll", "-q"]
