import React, { useState, useEffect } from "react";
import { Globe, Clock, Search, Info } from "lucide-react";

// Master UTC Start Time: June 28, 2026, 20:30:00 EDT / June 29, 2026, 00:30:00 UTC (8:30 PM Eastern Time)
const UTC_EVENT_TIME = new Date("2026-06-29T00:30:00Z");

const MAIN_PRESETS = [
  { city: "New York", country: "United States", zone: "America/New_York", requestedTime: "8:30 PM • Sun 28 Jun" },
  { city: "Los Angeles", country: "United States", zone: "America/Los_Angeles", requestedTime: "5:30 PM • Sun 28 Jun" },
  { city: "London", country: "United Kingdom", zone: "Europe/London", requestedTime: "1:30 AM • Mon 29 Jun" },
  { city: "Atlanta", country: "United States", zone: "America/New_York", requestedTime: "8:30 PM • Sun 28 Jun" },
  { city: "Dubai", country: "United Arab Emirates", zone: "Asia/Dubai", requestedTime: "4:30 AM • Mon 29 Jun" },
  { city: "Melbourne", country: "Australia", zone: "Australia/Melbourne", requestedTime: "10:30 AM • Mon 29 Jun" },
];

const OTHER_CITIES = [
  { city: "Sydney", country: "Australia", zone: "Australia/Sydney" },
  { city: "Tokyo", country: "Japan", zone: "Asia/Tokyo" },
  { city: "Singapore", country: "Singapore", zone: "Asia/Singapore" },
  { city: "Paris", country: "France", zone: "Europe/Paris" },
  { city: "Berlin", country: "Germany", zone: "Europe/Berlin" },
  { city: "Cape Town", country: "South Africa", zone: "Africa/Johannesburg" },
  { city: "São Paulo", country: "Brazil", zone: "America/Sao_Paulo" },
  { city: "Mumbai", country: "India", zone: "Asia/Kolkata" },
  { city: "Toronto", country: "Canada", zone: "America/Toronto" },
];

export default function TimezonePlanner() {
  const [userAgentZone, setUserAgentZone] = useState("");
  const [userLocalTime, setUserLocalTime] = useState("");
  const [userLocalDate, setUserLocalDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomCity, setSelectedCustomCity] = useState<any | null>(null);

  useEffect(() => {
    try {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setUserAgentZone(zone || "UTC");
      
      const optionsTime: Intl.DateTimeFormatOptions = { hour: "2-digit", minute: "2-digit", hour12: true };
      const optionsDate: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", year: "numeric" };
      
      const localizedTime = UTC_EVENT_TIME.toLocaleTimeString(navigator.language, { ...optionsTime, timeZone: zone });
      const localizedDate = UTC_EVENT_TIME.toLocaleDateString(navigator.language, { ...optionsDate, timeZone: zone });

      setUserLocalTime(localizedTime);
      setUserLocalDate(localizedDate);
    } catch (e) {
      setUserAgentZone("UTC");
      setUserLocalTime("7:30 PM");
      setUserLocalDate("Fri, Jun 26, 2026");
    }
  }, []);

  const handleSelectCustomCity = (cityObj: any) => {
    try {
      const optionsTime: Intl.DateTimeFormatOptions = { hour: "2-digit", minute: "2-digit", hour12: true };
      const optionsDate: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", year: "numeric" };

      const timeStr = UTC_EVENT_TIME.toLocaleTimeString("en-US", { ...optionsTime, timeZone: cityObj.zone });
      const dateStr = UTC_EVENT_TIME.toLocaleDateString("en-US", { ...optionsDate, timeZone: cityObj.zone });

      setSelectedCustomCity({
        city: cityObj.city,
        country: cityObj.country,
        time: timeStr,
        date: dateStr,
        zoneName: cityObj.zone,
      });
    } catch (err) {
      // Fallback
      setSelectedCustomCity({
        city: cityObj.city,
        country: cityObj.country,
        time: "Please verify locally",
        date: "Sunday 28 June 2026",
        zoneName: cityObj.zone,
      });
    }
  };

  const filteredCustomCities = OTHER_CITIES.filter((item) =>
    item.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="timezone-planner-section" className="w-full py-20 px-4 border-t border-zinc-900 bg-black relative">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-[10px] tracking-wider uppercase">
            <Globe className="text-zinc-500 animate-pulse" size={12} /> Global Broadcast Times
          </span>
          <h2 id="timezone-heading" className="font-display text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Check Your Timezone
          </h2>
          <p className="text-zinc-500 max-w-lg mx-auto text-sm">
            Here is when the live session starts in major hub cities, or search yours to synchronize calendars.
          </p>
        </div>

        {/* Localized Auto-Detector Widget */}
        {userAgentZone && (
          <div id="timezone-detector-card" className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 bg-zinc-900 rounded-xl border border-zinc-800 text-zinc-300 mt-1 md:mt-0">
                <Clock size={18} />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                  Detected Your Local Timezone
                </span>
                <h4 id="user-system-timezone" className="font-display font-medium text-white text-base md:text-lg">
                  {userLocalTime} · {userLocalDate}
                </h4>
                <p className="text-zinc-500 text-xs font-mono">
                  Calculated dynamically: <span className="text-zinc-400">{userAgentZone}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-mono px-3 py-1 rounded-lg">
              <Info size={11} /> 90 minutes Zoom Session
            </div>
          </div>
        )}

        {/* Primary Timezone Cards Grid */}
        <div id="timezone-presets-grid" className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {MAIN_PRESETS.map((preset) => (
            <div
              key={preset.city}
              id={`preset-card-${preset.city.toLowerCase()}`}
              className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl flex flex-col justify-between hover:border-zinc-800 transition-colors group"
            >
              <div>
                <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-wider group-hover:text-zinc-500 transition-colors block leading-none">
                  {preset.country}
                </span>
                <h4 className="font-display text-sm font-semibold text-white mt-1 group-hover:text-white transition-colors">
                  {preset.city}
                </h4>
              </div>
              <p className="font-mono text-[11px] font-medium text-zinc-400 mt-4 tracking-tight">
                {preset.requestedTime}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Custom Timezone Search Selector */}
        <div id="timezone-custom-search-container" className="pt-6 border-t border-zinc-900">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            
            {/* Search Column */}
            <div className="md:col-span-2 space-y-4">
              <div>
                <h4 className="font-display font-medium text-white text-sm">
                  Search other city start times
                </h4>
                <p className="text-zinc-600 text-xs mt-1 font-sans">
                  Select a city to render its exact conversion relative to Eastern Time (EDT).
                </p>
              </div>

              <div className="relative">
                <Search className="absolute left-3.5 top-3 text-zinc-600" size={14} />
                <input
                  type="text"
                  placeholder="Filter other capitals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 focus:border-zinc-700 focus:hover:border-zinc-700 hover:border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-700 outline-none transition-all font-sans"
                />
              </div>

              {/* Suggestions feed */}
              <div className="max-h-56 overflow-y-auto border border-zinc-900 rounded-xl divide-y divide-zinc-900/50 bg-zinc-950/30 scrollbar-thin">
                {filteredCustomCities.map((item) => (
                  <button
                    key={item.city}
                    type="button"
                    onClick={() => handleSelectCustomCity(item)}
                    className="w-full text-left px-4 py-2 hover:bg-zinc-900/50 transition-colors flex justify-between items-center text-xs group"
                  >
                    <span className="font-sans text-zinc-400 group-hover:text-white">
                      {item.city}, <span className="text-zinc-600">{item.country}</span>
                    </span>
                    <span className="font-mono text-[10px] text-zinc-600 group-hover:text-zinc-400">
                      View →
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Time Result Display Column */}
            <div className="md:col-span-3 flex items-center justify-center">
              {selectedCustomCity ? (
                <div id="timezone-result-panel" className="w-full p-6 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col justify-between min-h-[180px] animate-fade-in relative overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/[0.01] rounded-full blur-xl" />
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                        Calculated Broadcast Segment
                      </span>
                      <h4 id="custom-timezone-city-title" className="font-display text-white text-xl font-bold mt-1">
                        {selectedCustomCity.city}, {selectedCustomCity.country}
                      </h4>
                    </div>
                    <div className="px-2 py-0.5 border border-zinc-800 rounded text-[9px] font-mono text-zinc-500">
                      {selectedCustomCity.zoneName}
                    </div>
                  </div>

                  <div className="my-4 border-t border-dashed border-zinc-900 pt-4">
                    <span className="text-[26px] font-mono font-bold text-white tracking-tight block">
                      {selectedCustomCity.time}
                    </span>
                    <span className="text-zinc-400 text-xs font-mono font-medium mt-1 block">
                      {selectedCustomCity.date}
                    </span>
                  </div>

                  <p className="text-[10px] font-mono text-zinc-600">
                    * Make sure to add to your calendar using Eastern Time (EDT) coordinates.
                  </p>
                </div>
              ) : (
                <div className="w-full border border-dashed border-zinc-900 rounded-2xl py-12 px-6 text-center text-zinc-600 font-mono text-xs flex flex-col items-center justify-center bg-zinc-950/10 min-h-[180px]">
                  <Globe size={24} className="text-zinc-800 mb-2.5" />
                  Select one of the custom cities from the list to see conversion times.
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
