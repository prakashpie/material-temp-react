import { palette } from './ref/palette';
import { sysColor, sysColorDark } from './sys/color';
import { compButton } from './comp/button';

export const tokens = {
  ref: {
    palette,
  },
  sys: {
    color: sysColor,
  },
  comp: {
    button: compButton,
  }
};

export const darkTokens = {
  sys: {
    color: sysColorDark,
  }
};
