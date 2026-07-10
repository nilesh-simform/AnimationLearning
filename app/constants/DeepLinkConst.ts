export const domain: string = 'animationlearning.page.link';

export const bundleId: string = 'com.simform.animationlearning';

export const scheme: string = 'animationlearning://';

export const deepLinkPrefixes = ['animationlearning://', `${domain}//`, `https://${domain}`];

export enum DeepLink {
  // animationlearning://magic_link&lang=en&tenantId=austin-electrical-qqm76
  MagicLink = 'magic_link',
  // animationlearning://forgot_password&lang=en&tenantId=austin-electrical-qqm76
  ForgotPassword = 'forgot_password',
  // animationlearning://?toastMessage=<message content>
  ToastMessage = 'toastMessage',
  // animationlearning://?signin
  SignIn = 'signin',
  // demotestapp://?details
  Details = 'details'
}

/**
 * Regex for deep links
 */
export const DeepLinkRegex = {
  SignIn: /^signin?$/,
  Details: /^(\d*)?details\/?(\d*)?$/
};

export default DeepLink;
