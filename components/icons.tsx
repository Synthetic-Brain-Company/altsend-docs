// The one icon library for these docs is Phosphor (docs/DECISIONS.md D-019).
// "/dist/ssr" draws the icons while the site is built, so the browser needs no extra code.
import {
  ArrowsLeftRightIcon,
  BookOpenIcon,
  ChartLineIcon,
  CodeIcon,
  CompassIcon,
  CreditCardIcon,
  LifebuoyIcon,
  MegaphoneIcon,
  PaperPlaneTiltIcon,
  PathIcon,
  RobotIcon,
  RocketLaunchIcon,
  TrayIcon,
  UserCheckIcon,
  WarningCircleIcon,
  WrenchIcon,
} from "@phosphor-icons/react/dist/ssr";

const icons = {
  ArrowsLeftRight: ArrowsLeftRightIcon,
  BookOpen: BookOpenIcon,
  ChartLine: ChartLineIcon,
  Code: CodeIcon,
  Compass: CompassIcon,
  CreditCard: CreditCardIcon,
  Lifebuoy: LifebuoyIcon,
  Megaphone: MegaphoneIcon,
  PaperPlaneTilt: PaperPlaneTiltIcon,
  Path: PathIcon,
  Robot: RobotIcon,
  RocketLaunch: RocketLaunchIcon,
  Tray: TrayIcon,
  UserCheck: UserCheckIcon,
  WarningCircle: WarningCircleIcon,
  Wrench: WrenchIcon,
};

export type IconName = keyof typeof icons;

// A wrong name stops the build, so a typo cannot leave a silent gap.
export function Icon({ name }: { name: string }) {
  const Glyph = icons[name as IconName];
  if (!Glyph) throw new Error(`Unknown icon "${name}". Add it to components/icons.tsx.`);
  return <Glyph weight="duotone" aria-hidden="true" className="text-fd-primary" />;
}
