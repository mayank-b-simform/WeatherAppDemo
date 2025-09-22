export const domain: string = 'weatherapp.page.link';

export const bundleId: string = 'com.simform.weatherapp';

export const deepLinkPrefixes = ['weatherapp://', `${domain}//`, `https://${domain}`];

export const deepLinkQueryParamsMatch: RegExp = /\?(.+)/;
export const routeReplace: RegExp = /.*?:\/\//g;
export const paramReplace: RegExp = /\/([^\\/]+)\/?$/;

export enum DeepLink {
  // weatherapp://magic_link&lang=en&tenantId=austin-electrical-qqm76
  MagicLink = 'magic_link',
  // weatherapp://forgot_password&lang=en&tenantId=austin-electrical-qqm76
  ForgotPassword = 'forgot_password',
  // weatherapp://?toastMessage=<message content>
  ToastMessage = 'toastMessage'
}

export default DeepLink;
