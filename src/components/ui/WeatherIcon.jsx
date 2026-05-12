import {
  Sun, CloudSun, Cloud, CloudFog, CloudDrizzle,
  CloudRain, CloudSnow, Snowflake, CloudLightning, Moon, CloudMoon,
} from 'lucide-react';
import { WEATHER_CONDITIONS } from '@/lib/constants';

const ICON_MAP = {
  Sun, CloudSun, Cloud, CloudFog, CloudDrizzle,
  CloudRain, CloudSnow, Snowflake, CloudLightning,
  Moon, CloudMoon,
};

const SIZE_MAP = {
  sm: 20, md: 28, lg: 48, xl: 72, '2xl': 96,
};

const ANIMATION_MAP = {
  Sun: 'animate-spin-slow',
  Moon: 'animate-pulse-glow',
  CloudSun: 'animate-float',
  CloudMoon: 'animate-float',
  Cloud: 'animate-float',
  CloudFog: 'animate-float',
  Snowflake: 'animate-spin-slow',
};

export default function WeatherIcon({
  code, isDay = true, size = 'md', animated = true, className = '',
}) {
  const condition = WEATHER_CONDITIONS[code] || { icon: 'Cloud' };
  let iconName = condition.icon;

  if (!isDay && iconName === 'Sun') iconName = 'Moon';
  if (!isDay && iconName === 'CloudSun') iconName = 'CloudMoon';

  const IconComponent = ICON_MAP[iconName] || Cloud;
  const pixelSize = SIZE_MAP[size] || SIZE_MAP.md;
  const animClass = animated ? (ANIMATION_MAP[iconName] || '') : '';

  return (
    <IconComponent
      size={pixelSize}
      className={`${animClass} ${className}`}
      strokeWidth={1.5}
    />
  );
}
