FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build

WORKDIR /src
COPY ["src/PKS.Web.Host/PKS.Web.Host.csproj", "src/PKS.Web.Host/"]
COPY ["src/PKS.Web.Core/PKS.Web.Core.csproj", "src/PKS.Web.Core/"]
COPY ["src/PKS.Application/PKS.Application.csproj", "src/PKS.Application/"]
COPY ["src/PKS.Core/PKS.Core.csproj", "src/PKS.Core/"]
COPY ["src/PKS.EntityFrameworkCore/PKS.EntityFrameworkCore.csproj", "src/PKS.EntityFrameworkCore/"]
WORKDIR "/src/src/PKS.Web.Host"
RUN dotnet restore 

WORKDIR /src
COPY ["src/PKS.Web.Host", "src/PKS.Web.Host"]
COPY ["src/PKS.Web.Core", "src/PKS.Web.Core"]
COPY ["src/PKS.Application", "src/PKS.Application"]
COPY ["src/PKS.Core", "src/PKS.Core"]
COPY ["src/PKS.EntityFrameworkCore", "src/PKS.EntityFrameworkCore"]
WORKDIR "/src/src/PKS.Web.Host"
RUN dotnet publish -c Release -o /publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:9.0
ENV ASPNETCORE_URLS=http://+:80
EXPOSE 80
WORKDIR /app
COPY --from=build /publish .
ENTRYPOINT ["dotnet", "PKS.Web.Host.dll"]
