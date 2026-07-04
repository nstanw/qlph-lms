// Root interface
export interface UserConfigurations {
    accessToken(arg0: string, accessToken: any): unknown;
    multiTenancy: IMultiTenancy;
    session: ISession;
    localization: ILocalization;
    features: IFeatures;
    auth: IAuth;
    nav: INav;
    setting: ISetting;
    clock: IClock;
    timing: ITiming;
    security: ISecurity;
    custom: any;
}

// MultiTenancy
interface IMultiTenancy {
    isEnabled: boolean;
    ignoreFeatureCheckForHostUsers: boolean;
    sides: {
        host: number;
        tenant: number;
    };
}

// Session
interface ISession {
    userId: number | null;
    tenantId: number | null;
    impersonatorUserId: number | null;
    impersonatorTenantId: number | null;
    multiTenancySide: number;
}

// Localization
interface ILocalization {
    currentCulture: ICulture;
    languages: ILanguage[];
    currentLanguage: ILanguage;
    sources: ILocalizationSource[];
    values: { [key: string]: { [key: string]: string } };
}

interface ICulture {
    name: string;
    displayName: string;
}

interface ILanguage {
    name: string;
    displayName: string;
    icon: string;
    isDefault: boolean;
    isDisabled: boolean;
    isRightToLeft: boolean;
}

interface ILocalizationSource {
    name: string;
    type: string;
}

// Features
interface IFeatures {
    allFeatures: Record<string, any>;
}

// Auth
interface IAuth {
    allPermissions: string;
    grantedPermissions: string;
}

// Nav
interface INav {
    menus: {
        MainMenu: IMenu;
    };
}

interface IMenu {
    name: string;
    displayName: string;
    customData: any;
    items: any[];
}

// Setting
interface ISetting {
    values: { [key: string]: string };
}

// Clock
interface IClock {
    provider: string;
}

// Timing
interface ITiming {
    timeZoneInfo: {
        windows: {
            timeZoneId: string;
            baseUtcOffsetInMilliseconds: number;
            currentUtcOffsetInMilliseconds: number;
            isDaylightSavingTimeNow: boolean;
        };
        iana: {
            timeZoneId: string;
        };
    };
}

// Security
interface ISecurity {
    antiForgery: {
        tokenCookieName: string;
        tokenHeaderName: string;
    };
}
