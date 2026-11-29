import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { MapSatellite, CountryPop, DashedRoute, MapPin, FlagPin } from "../../../lib/MapSatellite";
import { ease } from "../../../lib/theme";
import map from "../../../data/arabia_map.json";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0.16 «…а в Саудовской Аравии строят ещё выше.»: UAE and Saudi Arabia pop out with flat accent fills + small flag pins, pins, dashed route, drift to Jeddah. */
export const S16Map: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 84], [0, 1], { ...clamp, easing: ease.inOut });
  const { dubai, jeddah } = map.pins as Record<string, number[]>;
  const cam = { cx: interpolate(p, [0, 1], [2420, 1820]), cy: interpolate(p, [0, 1], [1240, 1330]), zoom: interpolate(p, [0, 1], [1.32, 1.14]) };
  const screenScale = (1920 / map.w) * cam.zoom;
  const C = map.countries as Record<string, { d: string; bbox: number[] }>;
  return (
    <AbsoluteFill>
      <MapSatellite src="img/arabia_s2.jpg" w={map.w} h={map.h} cam={cam} tiltDeg={4} credit="Снимок: Sentinel-2 cloudless 2016, EOX, CC BY 4.0">
        {/* flat accent fills (§2 map fills) + small flag pins; no whole-country flag fill (KSA flag carries religious script) */}
        <CountryPop id="sau" d={C.SAU.d} bbox={C.SAU.bbox} fill="#3CC8B4" start={15} height={22} />
        <CountryPop id="are" d={C.ARE.d} bbox={C.ARE.bbox} fill="#E8C030" start={1} height={22} />
        <DashedRoute a={dubai} b={jeddah} start={32} dur={30} arch={-0.12} width={9} />
        <MapPin x={dubai[0]} y={dubai[1] - 22} text="Дубай" start={5} screenScale={screenScale} />
        <FlagPin x={C.ARE.bbox[0] * 0.55 + C.ARE.bbox[2] * 0.45} y={(C.ARE.bbox[1] + C.ARE.bbox[3]) / 2 + 40} flag="img/flag_ae.png" start={8} screenScale={screenScale} />
        <FlagPin x={(C.SAU.bbox[0] + C.SAU.bbox[2]) / 2 + 60} y={(C.SAU.bbox[1] + C.SAU.bbox[3]) / 2} flag="img/flag_sa.png" start={21} screenScale={screenScale} />
        <MapPin x={jeddah[0]} y={jeddah[1] - 22} text="Джидда" start={24} screenScale={screenScale} />
      </MapSatellite>
    </AbsoluteFill>
  );
};
