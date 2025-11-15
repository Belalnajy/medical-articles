import { HeroSection } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { ChevronRight } from "lucide-react";
import { SlidersHorizontal } from "lucide-react";
import { Calendar } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Clock } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  const healthFacts = [
    "Drinking 8 glasses of water daily can improve cognitive health by up to 23%.",
    "Regular exercise can reduce the risk of chronic diseases by up to 30%.",
    "Adequate sleep can enhance memory and learning by 20-40%.",
  ];

  // const categoryLabels = [
  //   { name: `Cardiology` },
  //   { name: `Nutrition` },
  //   { name: `Fitness` },
  // ];

  // const categoryLabelsElements = categoryLabels.map(function (item) {
  //   return (
  //     <span
  //       className="absolute top-0 left-0 m-4 px-4 py-1 rounded-2xl bg-red-500"
  //       key={item.name}
  //     >
  //       {item.name}
  //     </span>
  //   );
  // });
  return (
    <>
      <HeroSection />

      {/* facts carousel */}
      <section className="py-8">
        <div className=" mx-auto px-4">
          <Carousel className="w-full max-w-7xl mx-auto">
            <CarouselContent>
              {healthFacts.map((fact, index) => (
                <CarouselItem key={index}>
                  <div className="p-8 bg-blue-50 rounded-lg text-center">
                    <h3 className="text-3xl font-semibold mb-4">
                      Did you know?
                    </h3>
                    <p className="text-gray-700 text-lg">{fact}</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* trending articles */}
      <section className="py-12 px-4 ">
        <div className="container mx-auto">
          <div className="flex flex-row items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Trending Articles</h2>
            <Button
              variant="ghost"
              className="text-xl cursor-pointer text-primary"
            >
              View all <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="group">
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 h-full flex flex-col relative">
                  <span className="absolute top-0 left-0 m-4 px-4 py-1 rounded-2xl bg-primary text-secondary">
                    Cardiology
                  </span>
                  <div className="h-48 bg-gray-200 overflow-hidden">
                    <img
                      src={`https://source.unsplash.com/random/600x400?medical,health,${item}`}
                      alt="Article cover"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex flex-col grow">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-indigo-600 transition-colors">
                      {`Breakthrough in ${
                        item === 1
                          ? "Cardiology"
                          : item === 2
                          ? "Neurology"
                          : "Medical Research"
                      }`}
                    </h3>
                    <p className="text-gray-600 text-sm flex-grow">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </p>
                    <Button
                      variant="link"
                      className="w-fit p-0 h-auto mt-4 text-indigo-600 hover:no-underline group-hover:underline"
                    >
                      Read more <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* browse by category */}
      <section className="py-12 bg-blue-50">
        <div className="mx-auto px-4 text-center">
          <h3 className="text-3xl font-semibold mb-4">Browse by Category</h3>
          <Carousel
            opts={{
              align: "start",
              slidesToScroll: 5,
            }}
            className="w-full"
          >
            <CarouselContent>
              {[
                { name: "Mental Health", icon: "❤️" },
                { name: "Nutrition", icon: "🧠" },
                { name: "Sleep", icon: "👶" },
                { name: "Fitness", icon: "🤚" },
                { name: "General Health", icon: "👁️" },
                { name: "Dentistry", icon: "🦷" },
                { name: "Orthopedics", icon: "🦴" },
                { name: "Gynecology", icon: "🌸" },
                { name: "Psychiatry", icon: "🧠💊" },
                { name: "Urology", icon: "💧" },
              ].map((category, index) => (
                <CarouselItem key={index} className="md:basis-1/5">
                  <div className="flex flex-col items-center p-4">
                    <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-4xl mb-2">
                      {category.icon}
                    </div>
                    <span className="text-xl font-medium text-center">
                      {category.name}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-6">
              <ButtonGroup>
                <Button variant="outline" size="sm">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <Button variant="outline" size="sm">
                  4
                </Button>
                <Button variant="outline" size="sm">
                  5
                </Button>
              </ButtonGroup>
            </div>
          </Carousel>
        </div>
      </section>

      {/* latest articles */}
      <section className="py-12">
        <div className="mx-auto px-4">
          <div className="flex flex-row items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Latest Articles</h2>
            <Button
              variant="ghost"
              className="text-xl mb-4 cursor-pointer text-primary"
            >
              Filter <SlidersHorizontal className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="group">
                <div className="bg-white rounded-lg overflow-hidden border border-gray-300 hover:shadow-lg transition-shadow duration-300 h-full flex flex-row p-4">
                  <div className="h-48 w-1/4 bg-gray-200 overflow-hidden rounded-lg">
                    <img
                      src={`https://source.unsplash.com/random/600x400?medical,health,${item}`}
                      alt="Article cover"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex flex-col grow px-4">
                    <div className="flex flex-row justify-between">
                      <span className="px-4 py-1 rounded-2xl bg-primary text-secondary self-start">
                        Cardiology
                      </span>
                      <span className="text-xs text-gray-500">4 hours ago</span>
                    </div>
                    <h3 className="text-xl font-semibold my-4 group-hover:text-indigo-600 transition-colors">
                      {`Breakthrough in ${
                        item === 1
                          ? "Cardiology"
                          : item === 2
                          ? "Neurology"
                          : "Medical Research"
                      }`}
                    </h3>
                    <p className="text-gray-600 text-sm grow">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </p>
                    <div className="flex flex-row justify-between">
                      <div className="flex flex-row gap-4">
                        <div className="flex flex-row text-sm">
                          <Calendar size={20} />
                          <span>6 June</span>
                        </div>
                        <div className="flex flex-row text-sm">
                          <Clock size={20} />
                          <span>10 min read</span>
                        </div>
                      </div>
                      <Button
                        variant="link"
                        className="p-0 h-auto text-indigo-600 hover:no-underline group-hover:underline"
                      >
                        Read article
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-6">
            <Button className="text-lg bg-transparent border border-primary text-primary hover:bg-transparent cursor-pointer">
              Load more articles
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
