import { Laptop, Key, Hired, Cash, Pages, Catch, Dots, Locked, Hands, Title } from "./Real";
import { Ad, Erase, Two, Study, Door, Price } from "./Graphic";
export const SCENES: Record<string, React.FC> = {
  laptop: Laptop, ad: Ad, key: Key, erase: Erase, hired: Hired, cash: Cash, two: Two, pages: Pages, study: Study, catch: Catch, door: Door, dots: Dots,
  locked: Locked, price: Price, hands: Hands, title: Title,
};
