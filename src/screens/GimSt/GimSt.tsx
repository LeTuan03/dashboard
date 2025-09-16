import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";

const navigationTabs = [
  { id: "giam-sat", label: "Giám sát", active: true },
  { id: "du-bao", label: "Dự báo", active: false },
  { id: "quan-ly", label: "Quản lý", active: false },
  { id: "tai-khoan", label: "Tài khoản", active: false },
];

const timeFilterTabs = [
  { id: "by-hour", label: "按时", active: true },
  { id: "by-day", label: "按天", active: false },
  { id: "by-month", label: "按月", active: false },
];

const maskGroupImages = [
  { src: "/mask-group.png", left: "left-[488px]" },
  { src: "/mask-group-1.png", left: "left-[568px]" },
  { src: "/mask-group-2.png", left: "left-[648px]" },
  { src: "/mask-group-3.png", left: "left-[728px]" },
  { src: "/mask-group-4.png", left: "left-[808px]" },
  { src: "/mask-group-5.png", left: "left-[888px]" },
  { src: "/mask-group-6.png", left: "left-[968px]" },
  { src: "/mask-group-7.png", left: "left-[1048px]" },
  { src: "/mask-group-8.png", left: "left-[1128px]" },
  { src: "/mask-group-9.png", left: "left-[1208px]" },
  { src: "/mask-group-10.png", left: "left-[1288px]" },
];

const verticalMaskGroups = [
  { src: "/mask-group-13.png", top: "top-0" },
  { src: "/mask-group-14.png", top: "top-20" },
  { src: "/mask-group-15.png", top: "top-40" },
  { src: "/mask-group-16.png", top: "top-60" },
  { src: "/mask-group-17.png", top: "top-80" },
  { src: "/mask-group-18.png", top: "top-[400px]" },
  { src: "/mask-group-19.png", top: "top-[480px]" },
  { src: "/mask-group-20.png", top: "top-[560px]" },
];

export const GimSt = (): JSX.Element => {
  return (
    <div className="bg-[#031921] grid justify-items-center [align-items:start] w-screen">
      <div className="bg-[#031921] w-[1920px] h-[1080px]">
        <div className="relative h-[1080px] bg-[url(/--.png)] bg-cover bg-[50%_50%]">
          <img className="absolute w-px h-px top-0 left-0" alt="Group" />

          <header className="absolute w-[1904px] h-[65px] top-1 left-2">
            <div className="absolute w-[1904px] h-[65px] top-0 left-0">
              <img
                className="absolute w-[438px] h-[58px] top-1 left-0"
                alt="Group"
                src="/group-427318834.png"
              />

              <div className="absolute w-[438px] h-[58px] top-[3px] left-[1466px] bg-[url(/group-427318835.png)] bg-[100%_100%]">
                <img
                  className="absolute w-16 h-px top-0 left-[358px] object-cover"
                  alt="Vector"
                  src="/vector-594.svg"
                />
                <img
                  className="absolute w-4 h-px top-0 left-[334px] object-cover"
                  alt="Vector"
                  src="/vector-596.svg"
                />
                <img
                  className="absolute w-4 h-px top-0 left-[310px] object-cover"
                  alt="Vector"
                  src="/vector-596.svg"
                />
              </div>

              <div className="absolute w-[1014px] h-[65px] top-0 left-[446px]">
                <div className="relative w-[1013px] h-[67px] -top-px -left-px">
                  <img
                    className="absolute w-[507px] h-2.5 top-[57px] left-0"
                    alt="Vector"
                    src="/vector-598.svg"
                  />
                  <img
                    className="absolute w-[506px] h-2.5 top-[57px] left-[507px]"
                    alt="Vector"
                    src="/vector-599.svg"
                  />
                  <img
                    className="absolute w-[507px] h-2.5 top-0 left-0"
                    alt="Vector"
                    src="/vector-600.svg"
                  />
                  <img
                    className="absolute w-[506px] h-2.5 top-0 left-[507px]"
                    alt="Vector"
                    src="/vector-597.svg"
                  />
                  <img
                    className="absolute w-[1010px] h-[63px] top-0.5 left-0.5"
                    alt="Mask group"
                    src="/mask-group-12.png"
                  />

                  <h1 className="absolute top-2 left-[363px] [font-family:'SFU_Helvetica-Black',Helvetica] font-black text-white text-4xl text-center tracking-[1.80px] leading-[normal]">
                    DENGUE EWS
                  </h1>

                  <img
                    className="absolute w-[72px] h-5 top-[23px] left-[243px]"
                    alt="Group"
                    src="/group-427318837.png"
                  />
                  <img
                    className="absolute w-[72px] h-5 top-[23px] left-[699px]"
                    alt="Group"
                    src="/group-427318838.png"
                  />
                  <img
                    className="absolute w-[26px] h-[26px] top-5 left-5"
                    alt="Group"
                    src="/group-427318839.png"
                  />
                  <img
                    className="absolute w-[104px] h-2 top-[29px] left-[65px]"
                    alt="Union"
                    src="/union-1.svg"
                  />
                  <img
                    className="absolute w-[26px] h-[26px] top-[21px] left-[968px]"
                    alt="Group"
                    src="/group-427318840.png"
                  />
                  <img
                    className="absolute w-[104px] h-2 top-[30px] left-[845px]"
                    alt="Union"
                    src="/union.svg"
                  />
                </div>
              </div>
            </div>

            <nav className="flex gap-0 absolute top-[11px] left-[1466px]">
              {navigationTabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant="ghost"
                  className={`w-[90px] h-[43px] relative ${
                    tab.active
                      ? "bg-[#1ec6ff4c] border border-solid border-[#1ec6ff] text-white"
                      : "bg-[#1ec6ff1f] border border-solid border-[#1ec6ff33] text-[#1ec6ff]"
                  } [font-family:'Inter',Helvetica] ${tab.active ? "font-semibold" : "font-normal"} text-base h-auto`}
                >
                  <div className="absolute w-20 h-[35px] top-1 left-1" />
                  <span className="relative z-10">{tab.label}</span>
                  <img
                    className="absolute w-[88px] h-[43px] top-0 left-0"
                    alt="Rectangle"
                    src="/rectangle-34624105.svg"
                  />
                  <img
                    className="absolute w-[88px] h-[35px] top-[5px] left-0"
                    alt="Rectangle"
                    src="/rectangle-34624099.svg"
                  />
                </Button>
              ))}
            </nav>

            <div className="inline-flex items-center gap-3.5 absolute top-[22px] left-5">
              <div className="inline-flex items-center gap-[11px] relative flex-[0_0_auto]">
                <time className="relative w-[72px] h-[19px]">
                  <div className="absolute top-0 left-0 font-bold text-base whitespace-nowrap [font-family:'Inter',Helvetica] text-[#1ec6ff] tracking-[0] leading-[normal]">
                    15:04:22
                  </div>
                </time>
                <img
                  className="relative w-px h-4 object-cover"
                  alt="Line"
                  src="/line-536.svg"
                />
                <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#1ec6ff] text-xs tracking-[0] leading-[normal]">
                  2025-09-15
                </div>
              </div>

              <div className="inline-flex items-center gap-[7px] relative flex-[0_0_auto]">
                <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#1ec6ff] text-xs tracking-[0] leading-[18px] whitespace-nowrap">
                  Hà Nội
                </div>
                <img
                  className="relative w-px h-4 object-cover"
                  alt="Line"
                  src="/line-536.svg"
                />
                <div className="inline-flex items-center gap-2 relative flex-[0_0_auto]">
                  <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#1ec6ff] text-xs tracking-[0] leading-[18px] whitespace-nowrap">
                    Nhiều mây
                  </div>
                  <div className="relative w-5 h-5">
                    <div className="absolute w-5 h-[15px] top-0 left-0">
                      <div className="absolute w-5 h-3 top-0 left-0 backdrop-blur-[13.5px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(13.5px)_brightness(100%)] bg-[url(/clouds.svg)] bg-[100%_100%]" />
                      <img
                        className="absolute w-[3px] h-[5px] top-[9px] left-1"
                        alt="Element"
                        src="/1-1.svg"
                      />
                      <img
                        className="absolute w-[3px] h-[5px] top-[9px] left-[13px]"
                        alt="Element"
                        src="/1-2.svg"
                      />
                      <div className="absolute w-[15px] h-0.5 top-3 left-0.5 bg-[#00bbff8f] rounded-[31px] blur-[39px]" />
                    </div>
                    <img
                      className="absolute w-[3px] h-[5px] top-[15px] left-[9px]"
                      alt="Element"
                      src="/1.svg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </header>

          <Card className="absolute w-[432px] h-[50px] top-[93px] left-6 bg-transparent border-0">
            <CardContent className="relative w-[430px] h-[50px] bg-[url(/-----24.svg)] bg-[100%_100%] p-0">
              <img
                className="absolute w-2 h-px top-[49px] left-2.5 object-cover"
                alt="Line"
                src="/line-456.svg"
              />
              <h2 className="absolute top-2.5 left-5 [font-family:'Inter',Helvetica] font-bold text-white text-xl tracking-[0] leading-[30px] whitespace-nowrap">
                总览统计
              </h2>
              <img
                className="absolute w-2 h-px top-[49px] left-0 object-cover"
                alt="Line"
                src="/line-456.svg"
              />
              <img
                className="absolute w-2 h-px top-[49px] left-5 object-cover"
                alt="Line"
                src="/line-456.svg"
              />
              <img
                className="absolute w-[366px] h-px top-[49px] left-9 object-cover"
                alt="Line"
                src="/line-501.svg"
              />
              <img
                className="absolute w-5 h-[3px] top-[47px] left-[410px]"
                alt="Image"
                src="/-----1.svg"
              />
              <img
                className="absolute w-[430px] h-px top-0 left-0"
                alt="Element"
                src="/-----4.svg"
              />
            </CardContent>
          </Card>

          <div className="absolute w-8 h-px top-[92px] left-6 bg-[#1ec6ff]" />
          <div className="absolute w-8 h-px top-[92px] left-[422px] bg-[#1ec6ff]" />

          <Card className="absolute w-[430px] h-[425px] top-[631px] left-6 bg-transparent border-0">
            <CardContent className="absolute w-[430px] h-[425px] top-0 left-0 p-0">
              <div className="relative h-[425px]">
                <div className="absolute w-[432px] h-[50px] top-0 left-0">
                  <div className="relative w-[430px] h-[50px] bg-[url(/-----24.svg)] bg-[100%_100%]">
                    <img
                      className="absolute w-2 h-px top-[49px] left-2.5 object-cover"
                      alt="Line"
                      src="/line-456.svg"
                    />
                    <h2 className="absolute top-2.5 left-5 [font-family:'Inter',Helvetica] font-bold text-white text-xl tracking-[0] leading-[30px] whitespace-nowrap">
                      总览统计
                    </h2>
                    <img
                      className="absolute w-2 h-px top-[49px] left-0 object-cover"
                      alt="Line"
                      src="/line-456.svg"
                    />
                    <img
                      className="absolute w-2 h-px top-[49px] left-5 object-cover"
                      alt="Line"
                      src="/line-456.svg"
                    />
                    <img
                      className="absolute w-[366px] h-px top-[49px] left-9 object-cover"
                      alt="Line"
                      src="/line-501-1.svg"
                    />
                    <img
                      className="absolute w-5 h-[3px] top-[47px] left-[410px]"
                      alt="Image"
                      src="/-----1.svg"
                    />
                    <div className="absolute w-[430px] h-px top-0 left-0 bg-[url(/-----4.svg)] bg-[100%_100%]">
                      <div className="absolute w-8 h-px top-0 left-0 bg-[#1ec6ff]" />
                      <div className="absolute w-8 h-px top-0 left-[398px] bg-[#1ec6ff]" />
                    </div>
                  </div>
                </div>
                <img
                  className="h-[375px] absolute w-[430px] top-[50px] left-0"
                  alt="Group"
                  src="/group-427318856.png"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="absolute w-[458px] h-[261px] top-[795px] left-[976px] bg-transparent border-0">
            <CardContent className="relative h-[261px] p-0">
              <div className="absolute w-[459px] h-[50px] top-0 left-0">
                <div className="relative w-[457px] h-[50px] bg-[url(/-----24-1.svg)] bg-[100%_100%]">
                  <img
                    className="absolute w-2 h-px top-[49px] left-2.5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <h2 className="absolute top-2.5 left-5 [font-family:'Inter',Helvetica] font-bold text-white text-xl tracking-[0] leading-[30px] whitespace-nowrap">
                    总览统计
                  </h2>
                  <img
                    className="absolute w-2 h-px top-[49px] left-0 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-2 h-px top-[49px] left-5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-[393px] h-px top-[49px] left-9 object-cover"
                    alt="Line"
                    src="/line-501-2.svg"
                  />
                  <img
                    className="absolute w-5 h-[3px] top-[47px] left-[437px]"
                    alt="Image"
                    src="/-----1.svg"
                  />
                  <div className="absolute w-[457px] h-px top-0 left-0">
                    <img
                      className="absolute w-[430px] h-px top-0 left-0"
                      alt="Element"
                      src="/-----4.svg"
                    />
                    <div className="absolute w-8 h-px top-0 left-0 bg-[#1ec6ff]" />
                    <div className="absolute w-8 h-px top-0 left-[425px] bg-[#1ec6ff]" />
                  </div>
                </div>
              </div>
              <img
                className="absolute w-[458px] h-[211px] top-[50px] left-0"
                alt="Group"
                src="/group-427318856-1.png"
              />
            </CardContent>
          </Card>

          <Card className="absolute w-[458px] h-[261px] top-[796px] left-[488px] bg-transparent border-0">
            <CardContent className="relative h-[261px] p-0">
              <div className="absolute w-[459px] h-[50px] top-0 left-0">
                <div className="relative w-[457px] h-[50px] bg-[url(/-----24-1.svg)] bg-[100%_100%]">
                  <img
                    className="absolute w-2 h-px top-[49px] left-2.5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <h2 className="absolute top-2.5 left-5 [font-family:'Inter',Helvetica] font-bold text-white text-xl tracking-[0] leading-[30px] whitespace-nowrap">
                    总览统计
                  </h2>
                  <img
                    className="absolute w-2 h-px top-[49px] left-0 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-2 h-px top-[49px] left-5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-[393px] h-px top-[49px] left-9 object-cover"
                    alt="Line"
                    src="/line-501-2.svg"
                  />
                  <img
                    className="absolute w-5 h-[3px] top-[47px] left-[437px]"
                    alt="Image"
                    src="/-----1.svg"
                  />
                  <div className="absolute w-[457px] h-px top-0 left-0">
                    <img
                      className="absolute w-[430px] h-px top-0 left-0"
                      alt="Element"
                      src="/-----4.svg"
                    />
                    <div className="absolute w-8 h-px top-0 left-0 bg-[#1ec6ff]" />
                    <div className="absolute w-8 h-px top-0 left-[425px] bg-[#1ec6ff]" />
                  </div>
                </div>
              </div>
              <img
                className="absolute w-[458px] h-[211px] top-[50px] left-0"
                alt="Group"
                src="/group-427318856-2.png"
              />
            </CardContent>
          </Card>

          <Card className="absolute w-[430px] h-[259px] top-[93px] left-[1466px] bg-transparent border-0">
            <CardContent className="relative h-[259px] p-0">
              <div className="absolute w-[432px] h-[50px] top-0 left-0">
                <div className="relative w-[430px] h-[50px] bg-[url(/-----24.svg)] bg-[100%_100%]">
                  <img
                    className="absolute w-2 h-px top-[49px] left-2.5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <h2 className="absolute top-2.5 left-5 [font-family:'Inter',Helvetica] font-bold text-white text-xl tracking-[0] leading-[30px] whitespace-nowrap">
                    总览统计
                  </h2>
                  <img
                    className="absolute w-2 h-px top-[49px] left-0 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-2 h-px top-[49px] left-5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-[366px] h-px top-[49px] left-9 object-cover"
                    alt="Line"
                    src="/line-501.svg"
                  />
                  <img
                    className="absolute w-5 h-[3px] top-[47px] left-[410px]"
                    alt="Image"
                    src="/-----1.svg"
                  />
                  <div className="absolute w-[430px] h-px top-0 left-0 bg-[url(/-----4.svg)] bg-[100%_100%]">
                    <div className="absolute w-8 h-px top-0 left-0 bg-[#1ec6ff]" />
                    <div className="absolute w-8 h-px top-0 left-[398px] bg-[#1ec6ff]" />
                  </div>
                </div>
              </div>
              <img
                className="h-[209px] absolute w-[430px] top-[50px] left-0"
                alt="Group"
                src="/group-427318856-3.png"
              />
            </CardContent>
          </Card>

          <Card className="absolute w-[430px] h-[259px] top-[382px] left-[1466px] bg-transparent border-0">
            <CardContent className="absolute w-[430px] h-[259px] top-0 left-0 p-0">
              <div className="absolute w-[432px] h-[50px] top-0 left-0">
                <div className="relative w-[430px] h-[50px] bg-[url(/-----24.svg)] bg-[100%_100%]">
                  <img
                    className="absolute w-2 h-px top-[49px] left-2.5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <h2 className="absolute top-2.5 left-5 [font-family:'Inter',Helvetica] font-bold text-white text-xl tracking-[0] leading-[30px] whitespace-nowrap">
                    总览统计
                  </h2>
                  <img
                    className="absolute w-2 h-px top-[49px] left-0 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-2 h-px top-[49px] left-5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-[366px] h-px top-[49px] left-9 object-cover"
                    alt="Line"
                    src="/line-501.svg"
                  />
                  <img
                    className="absolute w-5 h-[3px] top-[47px] left-[410px]"
                    alt="Image"
                    src="/-----1.svg"
                  />
                  <div className="absolute w-[430px] h-px top-0 left-0 bg-[url(/-----4.svg)] bg-[100%_100%]">
                    <div className="absolute w-8 h-px top-0 left-0 bg-[#1ec6ff]" />
                    <div className="absolute w-8 h-px top-0 left-[398px] bg-[#1ec6ff]" />
                  </div>
                </div>
              </div>
              <img
                className="h-[209px] absolute w-[430px] top-[50px] left-0"
                alt="Group"
                src="/group-427318856-4.png"
              />
              <img
                className="absolute w-[428px] h-px top-[258px] left-px"
                alt="Group"
                src="/group-427318855.png"
              />
            </CardContent>
          </Card>

          <Card className="absolute w-[430px] h-[385px] top-[671px] left-[1466px] bg-transparent border-0">
            <CardContent className="absolute w-[430px] h-[385px] top-0 left-0 p-0">
              <div className="absolute w-[432px] h-[50px] top-0 left-0">
                <div className="relative w-[430px] h-[50px] bg-[url(/-----24.svg)] bg-[100%_100%]">
                  <img
                    className="absolute w-2 h-px top-[49px] left-2.5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <h2 className="absolute top-2.5 left-5 [font-family:'Inter',Helvetica] font-bold text-white text-xl tracking-[0] leading-[30px] whitespace-nowrap">
                    总览统计
                  </h2>
                  <img
                    className="absolute w-2 h-px top-[49px] left-0 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-2 h-px top-[49px] left-5 object-cover"
                    alt="Line"
                    src="/line-456.svg"
                  />
                  <img
                    className="absolute w-[366px] h-px top-[49px] left-9 object-cover"
                    alt="Line"
                    src="/line-501-1.svg"
                  />
                  <img
                    className="absolute w-5 h-[3px] top-[47px] left-[410px]"
                    alt="Image"
                    src="/-----1.svg"
                  />
                  <div className="absolute w-[430px] h-px top-0 left-0 bg-[url(/-----4.svg)] bg-[100%_100%]">
                    <div className="absolute w-8 h-px top-0 left-0 bg-[#1ec6ff]" />
                    <div className="absolute w-8 h-px top-0 left-[398px] bg-[#1ec6ff]" />
                  </div>
                </div>
              </div>
              <img
                className="h-[335px] absolute w-[430px] top-[50px] left-0"
                alt="Group"
                src="/group-427318856-5.png"
              />
              <img
                className="absolute w-[428px] h-px top-96 left-px"
                alt="Group"
                src="/group-427318896.png"
              />
            </CardContent>
          </Card>

          <Card
            className="absolute w-[432px] h-[244px] top-[357px] left-6 bg-transparent border-0
"
          >
            <CardContent className="absolute w-[430px] h-[50px] top-0 left-0 bg-[url(/-----24.svg)] bg-[100%_100%] p-0">
              <img
                className="absolute w-2 h-px top-[49px] left-2.5 object-cover"
                alt="Line"
                src="/line-456.svg"
              />
              <h2 className="absolute top-2.5 left-5 [font-family:'Inter',Helvetica] font-bold text-white text-xl tracking-[0] leading-[30px] whitespace-nowrap">
                总览统计
              </h2>
              <img
                className="absolute w-2 h-px top-[49px] left-0 object-cover"
                alt="Line"
                src="/line-456.svg"
              />
              <img
                className="absolute w-2 h-px top-[49px] left-5 object-cover"
                alt="Line"
                src="/line-456.svg"
              />
              <img
                className="absolute w-[366px] h-px top-[49px] left-9 object-cover"
                alt="Line"
                src="/line-501.svg"
              />
              <img
                className="absolute w-5 h-[3px] top-[47px] left-[410px]"
                alt="Image"
                src="/-----1.svg"
              />
              <div className="absolute w-[430px] h-px top-0 left-0 bg-[url(/-----4.svg)] bg-[100%_100%]">
                <div className="absolute w-8 h-px top-0 left-0 bg-[#1ec6ff]" />
                <div className="absolute w-8 h-px top-0 left-[398px] bg-[#1ec6ff]" />
              </div>

              <Tabs
                defaultValue="by-hour"
                className="absolute top-2.5 left-[258px]"
              >
                <TabsList className="bg-transparent p-0 h-auto">
                  {timeFilterTabs.map((tab) => (
                    <TabsTrigger
                      key={tab.id}
                      value={tab.id}
                      className={`inline-flex items-start gap-2.5 px-3 py-1 ${
                        tab.active
                          ? "border-t [border-top-style:solid] border-[#1ec6ff] bg-[linear-gradient(180deg,rgba(31,198,255,0.32)_0%,rgba(31,198,255,0)_100%)] text-[#1ec6ff]"
                          : "bg-[#0f2739] text-[#b4c0cc]"
                      } font-normal text-sm [font-family:'Inter',Helvetica] tracking-[0] leading-[normal] data-[state=active]:bg-[linear-gradient(180deg,rgba(31,198,255,0.32)_0%,rgba(31,198,255,0)_100%)] data-[state=active]:text-[#1ec6ff] data-[state=active]:border-t data-[state=active]:border-[#1ec6ff]`}
                    >
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </CardContent>

            <img
              className="absolute w-[368px] h-[91px] top-[77px] left-11"
              alt="Image"
              src="/----.png"
            />

            <div className="absolute w-px h-[194px] top-[50px] left-0">
              <div className="absolute w-px h-3.5 top-0 left-0 bg-[#1fc7ff3d]" />
              <div className="absolute w-px h-3.5 top-[34px] left-0 bg-[#1fc7ff3d]" />
              <div className="absolute w-px h-[134px] top-[60px] left-0 bg-[#1fc7ff3d]" />
              <div className="absolute w-px h-3.5 top-[19px] left-0 bg-[#1fc7ff3d]" />
              <div className="absolute w-px h-0.5 top-[15px] left-0 bg-[#1fc7ff80]" />
              <div className="absolute w-px h-0.5 top-[49px] left-0 bg-[#1fc7ff80]" />
              <div className="absolute w-px h-0.5 top-[53px] left-0 bg-[#1fc7ff80]" />
              <div className="absolute w-px h-0.5 top-14 left-0 bg-[#1fc7ff80]" />
            </div>

            <div className="absolute w-px h-[194px] top-[50px] left-[429px]">
              <div className="absolute w-px h-3.5 top-0 left-0 bg-[#1fc7ff3d]" />
              <div className="absolute w-px h-3.5 top-[34px] left-0 bg-[#1fc7ff3d]" />
              <div className="absolute w-px h-[134px] top-[60px] left-0 bg-[#1fc7ff3d]" />
              <div className="absolute w-px h-3.5 top-[19px] left-0 bg-[#1fc7ff3d]" />
              <div className="absolute w-px h-0.5 top-[15px] left-0 bg-[#1fc7ff80]" />
              <div className="absolute w-px h-0.5 top-[49px] left-0 bg-[#1fc7ff80]" />
              <div className="absolute w-px h-0.5 top-[53px] left-0 bg-[#1fc7ff80]" />
              <div className="absolute w-px h-0.5 top-14 left-0 bg-[#1fc7ff80]" />
            </div>

            <img
              className="absolute w-[428px] h-px top-[243px] left-px"
              alt="Group"
              src="/group-427318855-1.png"
            />
          </Card>

          <img
            className="absolute w-[430px] h-[184px] top-[143px] left-6"
            alt="Group"
            src="/group-427318858.png"
          />

          {maskGroupImages.map((image, index) => (
            <img
              key={`mask-group-${index}`}
              className={`absolute w-20 h-5 top-[93px] ${image.left}`}
              alt="Mask group"
              src={image.src}
            />
          ))}

          <img
            className="absolute w-[66px] h-5 top-[93px] left-[1368px]"
            alt="Mask group"
            src="/mask-group-11.png"
          />

          <div className="absolute w-2.5 h-[640px] top-[117px] left-[472px]">
            {verticalMaskGroups.map((image, index) => (
              <img
                key={`vertical-mask-${index}`}
                className={`absolute w-2.5 h-20 ${image.top} left-0`}
                alt="Mask group"
                src={image.src}
              />
            ))}
          </div>

          <img
            className="absolute w-[1872px] h-1 top-[1069px] left-6"
            alt="Group"
            src="/group-427318984.png"
          />

          <img
            className="absolute w-[948px] h-px top-[762px] left-[486px]"
            alt="Group"
            src="/group-427318865.png"
          />

          <img
            className="absolute w-[948px] h-px top-[117px] left-[486px]"
            alt="Group"
            src="/group-1142813078.png"
          />

          <img
            className="absolute w-px h-[644px] top-[118px] left-[486px]"
            alt="Group"
            src="/group-1142813079.png"
          />

          <img
            className="absolute w-px h-[644px] top-[118px] left-[1433px]"
            alt="Group"
            src="/group-427318875.png"
          />
        </div>
      </div>
    </div>
  );
};
