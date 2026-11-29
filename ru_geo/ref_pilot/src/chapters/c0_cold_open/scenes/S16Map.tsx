import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { MapSatellite, CountryPop, DashedRoute, MapPin } from "../../../lib/MapSatellite";
import { ease } from "../../../lib/theme";
import map from "../../../data/arabia_map.json";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0.16 «…а в Саудовской Аравии строят ещё выше.»: UAE and Saudi Arabia pop out with flag fills, pins, dashed route, drift to Jeddah. */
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
        <CountryPop id="sau" d={C.SAU.d} bbox={C.SAU.bbox} flag="img/flag_sa.png" start={15} height={22} />
        <CountryPop id="are" d={C.ARE.d} bbox={C.ARE.bbox} flag="img/flag_ae.png" start={1} height={22} />
        <DashedRoute a={dubai} b={jeddah} start={32} dur={30} arch={-0.12} width={9} />
        <MapPin x={dubai[0]} y={dubai[1] - 22} text="Дубай" start={5} screenScale={screenScale} />
        <MapPin x={jeddah[0]} y={jeddah[1] - 22} text="Джидда" start={24} screenScale={screenScale} />
      </MapSatellite>
    </AbsoluteFill>
  );
};
