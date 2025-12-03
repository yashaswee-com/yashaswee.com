import { Logos as LogosFeature } from "@/features/logos";

interface LogosProps {
  heading?: string;
  logos?: Parameters<typeof LogosFeature>[0]["logos"];
  className?: string;
}

const Logos = (props: LogosProps) => {
  return <LogosFeature {...props} />;
};

export { Logos };
