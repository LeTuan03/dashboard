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

export const GimSt = (): JSX.Element => {
  return (
    <div className="min-h-screen bg-[#000] text-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-[#1ec6ff33]">
        {/* Left section - Time and Location */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <time className="font-bold text-base text-[#1ec6ff]">15:04:22</time>
            <div className="w-px h-4 bg-[#1ec6ff33]" />
            <div className="text-xs text-[#1ec6ff]">2025-09-15</div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-xs text-[#1ec6ff]">Hà Nội</div>
            <div className="w-px h-4 bg-[#1ec6ff33]" />
            <div className="flex items-center gap-2">
              <div className="text-xs text-[#1ec6ff]">Nhiều mây</div>
              <div className="w-5 h-5 bg-[url(/clouds.svg)] bg-cover" />
            </div>
          </div>
        </div>

        {/* Center section - Logo */}
        <div className="flex items-center gap-4">
          <div className="w-[72px] h-5 bg-[url(/group-427318837.png)] bg-cover" />
          <h1 className="text-4xl font-black text-white tracking-[1.80px] [font-family:'SFU_Helvetica-Black',Helvetica]">
            DENGUE EWS
          </h1>
          <div className="w-[72px] h-5 bg-[url(/group-427318838.png)] bg-cover" />
        </div>

        {/* Right section - Navigation */}
        <nav className="flex gap-0">
          {navigationTabs.map((tab) => (
            <Button
              key={tab.id}
              variant="ghost"
              className={`w-[90px] h-[43px] ${
                tab.active
                  ? "bg-[#1ec6ff4c] border border-solid border-[#1ec6ff] text-white"
                  : "bg-[#1ec6ff1f] border border-solid border-[#1ec6ff33] text-[#1ec6ff]"
              } font-normal text-base [font-family:'Inter',Helvetica] ${tab.active ? "font-semibold" : ""}`}
            >
              {tab.label}
            </Button>
          ))}
        </nav>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-6 p-6 h-[calc(100vh-120px)]">
        {/* Left Column - 3 columns wide */}
        <div className="col-span-3 flex flex-col gap-6">
          {/* Top Chart */}
          <Card className="flex-1 bg-transparent border border-[#1ec6ff33]">
            <CardContent className="p-0">
              <div className="bg-[url(/-----24.svg)] bg-cover p-4 border-b border-[#1ec6ff33]">
                <h2 className="text-xl font-bold text-white">总览统计</h2>
              </div>
              <div className="p-4">
                <img
                  className="w-full h-auto"
                  alt="Chart"
                  src="/group-427318858.png"
                />
              </div>
            </CardContent>
          </Card>

          {/* Middle Chart with Tabs */}
          <Card className="flex-1 bg-transparent border border-[#1ec6ff33]">
            <CardContent className="p-0">
              <div className="bg-[url(/-----24.svg)] bg-cover p-4 border-b border-[#1ec6ff33] flex justify-between items-center">
                <h2 className="text-xl font-bold text-white">总览统计</h2>
                <Tabs defaultValue="by-hour">
                  <TabsList className="bg-transparent p-0 h-auto">
                    {timeFilterTabs.map((tab) => (
                      <TabsTrigger
                        key={tab.id}
                        value={tab.id}
                        className={`px-3 py-1 text-sm ${
                          tab.active
                            ? "border-t border-[#1ec6ff] bg-[linear-gradient(180deg,rgba(31,198,255,0.32)_0%,rgba(31,198,255,0)_100%)] text-[#1ec6ff]"
                            : "bg-[#0f2739] text-[#b4c0cc]"
                        } data-[state=active]:bg-[linear-gradient(180deg,rgba(31,198,255,0.32)_0%,rgba(31,198,255,0)_100%)] data-[state=active]:text-[#1ec6ff] data-[state=active]:border-t data-[state=active]:border-[#1ec6ff]`}
                      >
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>
              <div className="p-4">
                <img
                  className="w-full h-auto"
                  alt="Chart"
                  src="/----.png"
                />
              </div>
            </CardContent>
          </Card>

          {/* Bottom Chart */}
          <Card className="flex-1 bg-transparent border border-[#1ec6ff33]">
            <CardContent className="p-0">
              <div className="bg-[url(/-----24.svg)] bg-cover p-4 border-b border-[#1ec6ff33]">
                <h2 className="text-xl font-bold text-white">总览统计</h2>
              </div>
              <div className="p-4">
                <img
                  className="w-full h-auto"
                  alt="Chart"
                  src="/group-427318856.png"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Center Column - 6 columns wide */}
        <div className="col-span-6 flex flex-col gap-6">
          {/* Top Row - Two charts side by side */}
          <div className="grid grid-cols-2 gap-6 flex-1">
            <Card className="bg-transparent border border-[#1ec6ff33]">
              <CardContent className="p-0">
                <div className="bg-[url(/-----24-1.svg)] bg-cover p-4 border-b border-[#1ec6ff33]">
                  <h2 className="text-xl font-bold text-white">总览统计</h2>
                </div>
                <div className="p-4">
                  <img
                    className="w-full h-auto"
                    alt="Chart"
                    src="/group-427318856-2.png"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-transparent border border-[#1ec6ff33]">
              <CardContent className="p-0">
                <div className="bg-[url(/-----24-1.svg)] bg-cover p-4 border-b border-[#1ec6ff33]">
                  <h2 className="text-xl font-bold text-white">总览统计</h2>
                </div>
                <div className="p-4">
                  <img
                    className="w-full h-auto"
                    alt="Chart"
                    src="/group-427318856-1.png"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column - 3 columns wide */}
        <div className="col-span-3 flex flex-col gap-6">
          {/* Top Chart */}
          <Card className="flex-1 bg-transparent border border-[#1ec6ff33]">
            <CardContent className="p-0">
              <div className="bg-[url(/-----24.svg)] bg-cover p-4 border-b border-[#1ec6ff33]">
                <h2 className="text-xl font-bold text-white">总览统计</h2>
              </div>
              <div className="p-4">
                <img
                  className="w-full h-auto"
                  alt="Chart"
                  src="/group-427318856-3.png"
                />
              </div>
            </CardContent>
          </Card>

          {/* Middle Chart */}
          <Card className="flex-1 bg-transparent border border-[#1ec6ff33]">
            <CardContent className="p-0">
              <div className="bg-[url(/-----24.svg)] bg-cover p-4 border-b border-[#1ec6ff33]">
                <h2 className="text-xl font-bold text-white">总览统计</h2>
              </div>
              <div className="p-4">
                <img
                  className="w-full h-auto"
                  alt="Chart"
                  src="/group-427318856-4.png"
                />
              </div>
            </CardContent>
          </Card>

          {/* Bottom Chart */}
          <Card className="flex-1 bg-transparent border border-[#1ec6ff33]">
            <CardContent className="p-0">
              <div className="bg-[url(/-----24.svg)] bg-cover p-4 border-b border-[#1ec6ff33]">
                <h2 className="text-xl font-bold text-white">总览统计</h2>
              </div>
              <div className="p-4">
                <img
                  className="w-full h-auto"
                  alt="Chart"
                  src="/group-427318856-5.png"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#1ec6ff33] p-4">
        <div className="w-full h-1 bg-[url(/group-427318984.png)] bg-cover" />
      </footer>
    </div>
  );
};