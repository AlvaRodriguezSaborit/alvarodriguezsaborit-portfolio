import yo from "../assets/yo.png";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin, ContactRound } from "lucide-react";
import SocialLinksList from "../components/SocialLinksList";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <section className="w-full min-h-screen relative bg-linear-to-b from-[#FDFBF7] to-[#D5F899] flex flex-col overflow-hidden mb-16 md:mb-36">
        <div className="z-10 flex flex-col items-center text-center max-w-[90%] lg:max-w-[85%] xl:max-w-[80%] 2xl:max-w-[75%] mx-auto w-full flex-1 justify-between pt-20 xl:pt-24 pb-12 md:pb-0">
          <div className="flex flex-col items-center">
              <span className="mb-3 md:mb-4 xl:mb-6 2xl:mb-8 text-xs font-semibold tracking-[0.2em] text-gray-600 uppercase">
                PORTFOLIO · {year}
              </span>

              <motion.h1
                className="text-5xl sm:text-6xl font-bold tracking-tight text-black md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {t("hero.greeting")} <br />
                <span className="font-serif italic font-normal tracking-normal">
                  {t("hero.role")}
                </span>
              </motion.h1>
          </div>

          {/* Mobile layout */}
          <div className="flex flex-col items-center gap-8 md:hidden mt-8">
            <motion.img
              src={yo}
              alt="Profile picture"
              className="p-0! object-cover h-auto grayscale hover:grayscale-0 transition-all duration-300 w-full max-w-xs shadow-xl"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            />
            <p className="text-center font-normal text-lg leading-relaxed text-black max-w-md">
              {t("hero.bio")}
            </p>
            <div className="flex flex-row gap-4 items-center">
              <a href="#projects">
                <button className="group items-center font-semibold w-fit inline-flex gap-2 bg-black text-white cursor-pointer border border-black hover:bg-gray-950 px-4 py-2 rounded-lg transition-colors text-sm">
                  {t("hero.viewProjects")}
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </a>
              <a href="#contact">
                <button className="font-semibold inline-flex gap-2 bg-white text-black cursor-pointer border border-gray-300 hover:bg-gray-200 p-2 rounded-lg transition-colors text-sm">
                  {t("hero.contact")}
                  <ContactRound className="size-4" />
                </button>
              </a>
            </div>
            <div className="flex flex-row items-center gap-4">
              <motion.div
                className="flex flex-row gap-2 font-semibold bg-white border-[#d9d7d1] w-fit p-2 rounded-2xl text-sm"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <MapPin className="size-4" />
                <span>{t("hero.location")}</span>
              </motion.div>
              <SocialLinksList iconSize="size-8" />
            </div>
          </div>

          {/* Desktop layout */}
            <div className="hidden md:grid grid-cols-3 gap-4 xl:gap-6 w-full items-end">
              {/* Ubication */}
                <div className="flex flex-col justify-between items-start p-3 lg:p-5 xl:p-8 h-full min-w-0 z-20">
                  <div></div>
                  <SocialLinksList iconSize="size-9 lg:size-11 xl:size-12 2xl:size-14" />
                  <div className="self-start">
                    <motion.div
                      className="flex flex-row items-center gap-2 font-semibold bg-white border-[#d9d7d1] w-fit p-2 rounded-2xl text-xs lg:text-sm 2xl:text-base"
                      initial={{ opacity: 0, x: -25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <MapPin className="size-4 lg:size-5 shrink-0" />
                      <span>{t("hero.location")}</span>
                    </motion.div>
                  </div>
                </div>
                {/* Image */}
                <motion.img
                  src={yo}
                  alt="Profile picture"
                  className="p-0! object-cover h-auto grayscale hover:grayscale-0 transition-all duration-300 relative z-10 w-auto max-w-full max-h-[42vh] lg:max-h-[46vh] xl:max-h-[50vh] 2xl:max-h-none 2xl:w-full 2xl:max-w-md mx-auto mt-0 shadow-xl self-end"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -25 }}
                  transition={{ duration: 0.2 }}
                />
                {/* Buttons */}
                  <div className="p-3 lg:p-5 xl:p-8 h-full min-w-0">
                    <motion.div
                      className="h-full flex flex-col items-start justify-between gap-4"
                      initial={{ opacity: 0, x: 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div></div>
                        <p className="text-start font-normal text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl leading-relaxed text-black">
                          {t("hero.bio")}
                        </p>
                          <div className="flex flex-wrap gap-2 lg:gap-3 xl:gap-4 items-center">
                            <a href="#projects">
                                <button className="group items-center font-semibold w-fit inline-flex gap-2 bg-black text-white cursor-pointer border border-black hover:bg-gray-950 px-3 py-1.5 xl:px-4 xl:py-2 rounded-lg transition-colors text-sm xl:text-base whitespace-nowrap">
                                  {t("hero.viewProjects")}
                                  <ArrowUpRight className="size-4 xl:size-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </button>
                            </a>
                            <a href="#contact">
                                <button className="font-semibold inline-flex gap-2 bg-white text-black cursor-pointer border border-gray-300 hover:bg-gray-200 px-3 py-1.5 xl:p-2 rounded-lg transition-colors text-sm xl:text-base whitespace-nowrap">
                                  {t("hero.contact")}
                                  <ContactRound className="size-4 xl:size-5" />
                                </button>
                            </a>
                          </div>
                        </motion.div>
                      </div>
                  </div>
                </div>
              </section>
              );
}
