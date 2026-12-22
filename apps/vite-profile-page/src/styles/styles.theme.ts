import { antColors as ant, materialColors as material } from 'src/styles/styles.colors';

import { cssSize } from './styles.utils';

export type IThemeColors =
  'indigo' | 'purple' | 'blue' | 'magenta' | 'green' | 'red' | 'yellow' | 'orange' | 'pink';

export type IThemeProps = {
  colors: {
    main: string;
    mainBg: string;
    mainText: string;
    bg1: string;
    bg2: string;
    bg3: string;
    bg4: string;
    text1: string;
    text2: string;
    text3: string;
    text4: string;
    gray: string;
    yellow: string;
    red: string;
    blue: string;
    green: string;
    orange: string;
    pink: string;
    white: string;
    black: string;
  };
  fontSize: {
    md: string;
    label: string;
    sm: string;
    xs: string;
    h1: string;
    h2: string;
    h3: string;
    h4: string;
    h5: string;
    h6: string;
  };
  border: {
    sm: string;
    md: string;
    lg: string;
  };
  radius: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
  shadow: {
    sm: string;
    md: string;
    lg: string;
  };
};

export const getThemeColors = (isDark: boolean, color: IThemeColors) => {
  const lightTheme = {
    indigo: { main: material.indigo['400'], mainBg: material.indigo['900'] },
    purple: { main: material.purple['700'], mainBg: material.purple['900'] },
    blue: { main: material.blue['700'], mainBg: material.blue['900'] },
    green: { main: material.green['700'], mainBg: material.green['900'] },
    magenta: { main: material.red['700'], mainBg: material.red['900'] },
    red: { main: material.red['900'], mainBg: material.red['900'] },
    pink: { main: material.pink['700'], mainBg: material.pink['900'] },
    yellow: { main: ant.gold['700'], mainBg: ant.gold['900'] },
    orange: { main: ant.orange['700'], mainBg: ant.orange['900'] },
  };
  const darkTheme = {
    indigo: { main: material.indigo['300'], mainBg: material.indigo['400'] },
    purple: { main: material.purple['300'], mainBg: material.purple['400'] },
    blue: { main: material.blue['300'], mainBg: material.blue['400'] },
    green: { main: material.green['300'], mainBg: material.green['400'] },
    magenta: { main: material.red['500'], mainBg: material.red['400'] },
    red: { main: material.red['500'], mainBg: material.red['400'] },
    pink: { main: material.pink['500'], mainBg: material.pink['400'] },
    yellow: { main: ant.gold['500'], mainBg: ant.gold['400'] },
    orange: { main: ant.orange['500'], mainBg: ant.orange['400'] },
  };

  return isDark ? darkTheme[color] : lightTheme[color];
};

export const getTheme = (dark: boolean, color: IThemeColors) => {
  const themeColors = getThemeColors(dark, color);

  const theme: IThemeProps = {
    colors: {
      main: themeColors.main,
      mainBg: themeColors.mainBg,
      mainText: material.grey['50'],
      bg1: ant.gray['100'],
      bg2: ant.gray['200'],
      bg3: ant.gray['300'],
      bg4: ant.gray['500'],
      text1: ant.gray['900'],
      text2: ant.gray['800'],
      text3: ant.gray['700'],
      text4: ant.gray['600'],
      gray: material.grey['500'],
      yellow: ant.gold['600'],
      red: ant.red['800'],
      blue: ant.blue['500'],
      green: material.lightGreen['800'],
      orange: ant.orange['700'],
      pink: material.pink['700'],
      white: material.white,
      black: ant.gray['1300'],
    },
    fontSize: {
      h1: '1.5rem',
      h2: '1.35rem',
      h3: '1.25rem',
      h4: '1.15rem',
      h5: '1.1rem',
      h6: '1rem',
      md: '1rem',
      sm: '0.95rem',
      xs: '0.9rem',
      label: '0.8rem',
    },
    shadow: {
      lg: '0px 0px 5px 0px #0007',
      md: '0px 0px 5px 0px #0006',
      sm: '0px 0px 5px 0px #0005',
    },
    border: {
      lg: `solid 1px ${ant.gray['800']}`,
      md: `solid 1px ${ant.gray['600']}`,
      sm: `solid 1px ${ant.gray['500']}`,
    },
    radius: {
      full: '50%',
      xl: cssSize(6),
      lg: cssSize(5),
      md: cssSize(4),
      sm: cssSize(3),
    },
  };

  if (dark) {
    theme.colors.bg1 = ant.gray['1300'];
    theme.colors.bg2 = ant.gray['1200'];
    theme.colors.bg3 = ant.gray['1000'];
    theme.colors.bg4 = ant.gray['800'];
    theme.colors.text1 = ant.gray['400'];
    theme.colors.text2 = ant.gray['500'];
    theme.colors.text3 = ant.gray['600'];
    theme.colors.text4 = ant.gray['700'];
    theme.colors.gray = ant.gray['600'];
    theme.colors.white = ant.gray['300'];
    theme.border.lg = `solid 1px ${ant.gray['700']}`;
    theme.border.md = `solid 1px ${ant.gray['800']}`;
    theme.border.sm = `solid 1px ${ant.gray['900']}`;
    theme.shadow.lg = '0 0 0 1px #fff3';
    theme.shadow.md = '0 0 0 1px #fff2';
    theme.shadow.sm = '0 0 0 1px #fff1';
  }

  return theme;
};

export const getLocalTheme = () => {
  const mode = localStorage.getItem('theme_mode') || 'light';
  const color = localStorage.getItem('theme_color') || 'indigo';
  return { mode, color } as { mode: 'light' | 'dark'; color: IThemeColors };
};

export const saveLocalTheme = (mode: 'light' | 'dark', color: IThemeColors) => {
  if (mode) localStorage.setItem('theme_mode', mode);
  if (color) localStorage.setItem('theme_color', color);
};
