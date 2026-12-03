import React from "react";
import { Text, View } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { brand } from "@/brand";

/**
 * PigeonRace mark: pigeon in flight with speed lines on a brand-blue tile.
 * Same drawing as the web app's BrandMark and the app icon.
 */
export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Defs>
        <LinearGradient id="pr-g" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#3B6BFF" />
          <Stop offset="1" stopColor="#1A3FC7" />
        </LinearGradient>
      </Defs>
      <Rect width="32" height="32" rx="7.2" fill="url(#pr-g)" />
      {/* mark drawn in a 32-unit box, scaled to ~62% and centred */}
      <Path
        transform="translate(16 16) scale(0.62) translate(-14.6 -16.9)"
        d="M5 19.5c3.2.4 6-.3 8.6-2.4l3.1-2.6c1.6-1.3 3.5-2 5.6-2h3.2c.6 0 .9.7.5 1.1l-2.2 2.1c.9.6 1.4 1.6 1.2 2.7-.3 2-2 3.4-4 3.4h-5.4c-2.3 0-4.6.9-6.3 2.5l-.8.8"
        stroke="#fff"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Path
        transform="translate(16 16) scale(0.62) translate(-14.6 -16.9)"
        d="M13.5 16.6 9.8 9.4c2.9.3 5.4 2 6.9 4.5"
        stroke="#fff"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Circle transform="translate(16 16) scale(0.62) translate(-14.6 -16.9)" cx="23.2" cy="15" r="1.1" fill="#fff" />
      <Path
        transform="translate(16 16) scale(0.62) translate(-14.6 -16.9)"
        d="M3 13.5h4.5M2 16.5h3"
        stroke="#fff"
        strokeWidth={1.8}
        strokeLinecap="round"
        opacity={0.6}
        fill="none"
      />
    </Svg>
  );
}

/** Mark + wordmark, e.g. on the login screen. */
export function BrandLogo({ size = 40, light = false }: { size?: number; light?: boolean }) {
  return (
    <View className="flex-row items-center gap-2.5">
      <BrandMark size={size} />
      <Text className={`font-extrabold tracking-tight ${light ? "text-white" : "text-gray-900"}`} style={{ fontSize: size * 0.55 }}>
        {brand.name}
      </Text>
    </View>
  );
}
