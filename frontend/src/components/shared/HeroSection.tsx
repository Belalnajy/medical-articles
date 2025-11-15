import HeroBg from "@/assets/images/wire-frame-image-human-body-2120x1060.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function HeroSection() {
  return (
    <section
      className="h-dvh bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${HeroBg})` }}
    >
      <div className="bg-black/50 px-5 h-full w-full flex flex-col justify-center">
        <div className="mx-auto w-full">
          <h1 className="text-5xl font-semibold text-secondary">
            Latest Medical Research & Insights.
          </h1>
          <p className="w-1/2 text-secondary text-3xl py-6">
            Stay informed with cutting-edge medical research, breakthrough
            discoveries and expert insights from world's leading healthcare
            professionals.
          </p>
          <div className="flex w-full max-w-sm items-center gap-2 py-5">
            <Input
              type="search"
              placeholder="e.g. Heart Transplant"
              className="border-none bg-white"
            />
            <Button
              type="submit"
              variant="outline"
              className="bg-primary border-none px-6"
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
