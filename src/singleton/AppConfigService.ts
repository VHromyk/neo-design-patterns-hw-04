export class AppConfigService {
  private static instance: AppConfigService | undefined;

  public readonly companyName: string = "Acme Inc.";
  public readonly footer: string = "Confidential";

  private constructor() {}

  public static getInstance(): AppConfigService {
    if (!AppConfigService.instance) {
      AppConfigService.instance = new AppConfigService();
    }
    return AppConfigService.instance;
  }
}
