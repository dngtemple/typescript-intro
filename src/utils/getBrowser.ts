import {isChrome, isEdge, isFirefox, isIE, isOpera, isSafari} from 'react-device-detect';

export const BROWSER_INTERNET_EXPLORER = 'internet explorer';
export const BROWSER_GOOGLE_CHROME = 'google chrome';
export const BROWSER_MS_EDGE = 'microsoft edge';
export const BROWSER_FIREFOX = 'firefox';
export const BROWSER_UNKNOWN = 'unknown';
export const BROWSER_SAFARI = 'safari';
export const BROWSER_OPERA = 'opera';

type browsersType = 'opera' | 'firefox' | 'safari' | 'internet explorer' | 'microsoft edge' | 'google chrome' | 'unknown';

type getBrowerReturnType =
    | browsersType
    | {
          isOpera: boolean;
          isFirefox: boolean;
          isSafari: boolean;
          isIE: boolean;
          isEdge: boolean;
          isChrome: boolean;
      };

export default function getBrowser(returnString: boolean = true): getBrowerReturnType {
    let detectedBrowzer: browsersType = BROWSER_UNKNOWN;

    if (isChrome) detectedBrowzer = BROWSER_GOOGLE_CHROME;

    if (isEdge) detectedBrowzer = BROWSER_MS_EDGE;

    if (isFirefox) detectedBrowzer = BROWSER_FIREFOX;

    if (isIE) detectedBrowzer = BROWSER_INTERNET_EXPLORER;

    if (isOpera) detectedBrowzer = BROWSER_OPERA;

    if (isSafari) detectedBrowzer = BROWSER_SAFARI;

    if (returnString) {
        return detectedBrowzer;
    }

    return {
        isChrome,
        isEdge,
        isFirefox,
        isIE,
        isOpera,
        isSafari,
    };
}
