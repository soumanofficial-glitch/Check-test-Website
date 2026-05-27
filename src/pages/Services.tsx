import { useState, useEffect, FormEvent } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Droplets, Sun, CloudRain, Shield, CheckCircle2, 
  ArrowRight, Calculator, FileText, Check, Phone, HelpCircle, Briefcase, Play
} from "lucide-react";

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "irrigation";
  
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam && ["irrigation", "polyhouse", "solar", "subsidies"].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // State for the Subsidy Estimator Tool
  const [district, setDistrict] = useState("");
  const [landholding, setLandholding] = useState("");
  const [landUnit, setLandUnit] = useState("Acres");
  const [interest, setInterest] = useState("Drip Irrigation");
  const [category, setCategory] = useState("Small / Marginal Farmer");
  const [estimationResult, setEstimationResult] = useState<any>(null);

  const calculateSubsidy = (e: FormEvent) => {
    e.preventDefault();
    let estimatedPercent = "50% - 60%";
    let guideline = "";
    let schemeName = "";

    if (interest === "Drip Irrigation" || interest === "Sprinkler Irrigation") {
      schemeName = "PDMC (Pradhan Mantri Krishi Sinchayee Yojana)";
      if (category === "Small / Marginal Farmer") {
        estimatedPercent = "80% - 90%";
        guideline = "In West Bengal, small & marginal farmers receive higher rates under micro-irrigation schemes.";
      } else {
        estimatedPercent = "55% - 70%";
        guideline = "General category farmers are eligible for standard PDMC direct benefit transfers.";
      }
    } else if (interest === "Solar Pumping System") {
      schemeName = "PM-KUSUM (Component B)";
      estimatedPercent = "60% - 70%";
      guideline = "Standalone solar agriculture pump support covers both surface and submersible pumps up to 7.5 HP.";
    } else if (interest === "Polyhouse Construction") {
      schemeName = "State Mission on Horticulture / MIDH related subsidy";
      estimatedPercent = "50%";
      guideline = "Subsidy structure for greenhouse cladding and high-value capsicum/floriculture setups is based on cost-per-square-meter guidelines.";
    }

    setEstimationResult({
      scheme: schemeName,
      percent: estimatedPercent,
      desc: guideline,
      district: district || "your district",
      category,
      interest
    });
  };

  // Core Numbers
  const phoneNo = "+91 90518 78901";
  const whatsappMsg = (res: any) => {
    if (!res) return "Hello, I am interested in checking my subsidy eligibility for Green View Agro Tech services.";
    return `Hello Green View, I calculated my subsidy on your website:\n- System: ${res.interest}\n- Category: ${res.category}\n- Land: ${landholding} ${landUnit}\n- District: ${res.district}\n- Estimated Support: ${res.percent} under ${res.scheme}.\nPlease let me know if I am eligible!`;
  };

  return (
    <div className="pt-20 bg-[#fafbfa]">
      {/* Dynamic Jumbotron */}
      <section className="bg-gradient-to-r from-green-900 to-emerald-950 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1500" 
            alt="Water resource management" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-green-400 font-extrabold uppercase tracking-[0.2em] text-xs">Technical Expertise</span>
          <h1 className="text-4xl sm:text-5.5.xl font-black tracking-tight text-white drop-shadow-md">
            Our Solutions & Subsidies
          </h1>
          <p className="text-lg text-emerald-100 max-w-2xl mx-auto font-medium">
            Helping you cultivate modern crops with durable drip lines, solar pumps, sturdy polyhouses, and hassle-free subsidy documentation.
          </p>
        </div>
      </section>

      {/* Tabs Menu Navigation */}
      <section className="bg-white border-b border-gray-150 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex md:justify-center overflow-x-auto gap-2 md:gap-4 py-3 scrollbar-none">
            {[
              { id: "irrigation", label: "Irrigation Systems", icon: Droplets },
              { id: "polyhouse", label: "Polyhouse Construction", icon: Sun },
              { id: "solar", label: "Solar Pumping", icon: CloudRain },
              { id: "subsidies", label: "Subsidies & Estimator", icon: Calculator }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm shrink-0 transition-all ${
                  activeTab === tab.id 
                    ? "bg-green-600 text-white shadow-lg shadow-green-600/10" 
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-150"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tabs Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {activeTab === "irrigation" && (
              <motion.div
                key="tab-irrigation"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-16"
              >
                {/* Intro */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <h2 className="text-3xl sm:text-4.5xl font-extrabold text-gray-950 tracking-tight">
                      Irrigation Solutions That Actually Fit Your Farm
                    </h2>
                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                      Water is the most valuable thing on your farm, and losing it to inefficient systems means losing money season after season. We design and install irrigation systems that deliver water exactly where it's needed — no wastage, no guesswork. Whether you're a small farmer with a half-acre vegetable plot or a larger operation looking to cover many acres efficiently, we've done it before.
                    </p>
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-md border border-gray-150">
                    <img 
                      src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&q=80&w=1200" 
                      alt="Drip line in field" 
                      className="w-full h-80 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Sub-categories */}
                <div className="space-y-8 pt-8">
                  <h3 className="text-2.5xl font-bold text-gray-900 border-b border-gray-200 pb-3">What We Do</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Drip Irrigation */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4">
                      <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl w-fit">
                        <Droplets className="w-6 h-6" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-950">Drip Irrigation</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Delivers water directly to the root zone of each plant through a network of pipes, tubes, and emitters. Saves 30–50% more water compared to flood irrigation, improving crop yield and quality.
                      </p>
                      <p className="text-sm text-gray-500">
                        <strong>Best for:</strong> Vegetables, fruits, cash crops, orchards, plantation crops.
                      </p>
                    </div>

                    {/* Sprinkler Irrigation */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4">
                      <div className="bg-blue-50 text-blue-500 p-3 rounded-2xl w-fit">
                        <CloudRain className="w-6 h-6" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-950">Sprinkler Irrigation</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Mimics rainfall by spraying water over the crop through standard or layout-spaced sprinklers. Works suited for crops that benefit from uniform surface moisture.
                      </p>
                      <p className="text-sm text-gray-500">
                        <strong>Best for:</strong> Wheat, groundnuts, vegetables, lawns, large open fields.
                      </p>
                    </div>

                    {/* Mini & Micro */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4">
                      <div className="bg-blue-50 text-teal-600 p-3 rounded-2xl w-fit">
                        <Droplets className="w-6 h-6" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-950">Mini & Micro Irrigation</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Interim precision systems that sit between drip and sprinkler. Perfect for dense high-value cultivation, nursery beds, and specialized orchard blocks.
                      </p>
                      <p className="text-sm text-gray-500">
                        <strong>Best for:</strong> Orchards, nurseries, coconut, banana, arecanut farms.
                      </p>
                    </div>

                    {/* Pop-up Irrigation */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4">
                      <div className="bg-gray-50 text-blue-600 p-3 rounded-2xl w-fit">
                        <Sun className="w-6 h-6" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-950">Pop-Up Irrigation</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Heads automatically retract into the sod when pressure is turned off, keeping landscapes uncluttered. Ideal for private estates, villas, and institutions.
                      </p>
                      <p className="text-sm text-gray-500">
                        <strong>Best for:</strong> Private gardens, farmhouses, landscapes, institutional lawns.
                      </p>
                    </div>

                    {/* Foggers / Misting */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4">
                      <div className="bg-teal-50 text-teal-600 p-3 rounded-2xl w-fit">
                        <Droplets className="w-6 h-6" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-950">Foggers / Misting Systems</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Distributes ultra-fine droplets that instantly cool air and maintain critical node humidity inside greenhouse structures or livestock sheds.
                      </p>
                      <p className="text-sm text-gray-500">
                        <strong>Best for:</strong> Polyhouses, plant nurseries, cooling in poultry or livestock sheds.
                      </p>
                    </div>

                    {/* Authorized Brands */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-3xl border border-green-150 shadow-sm space-y-4 flex flex-col justify-between">
                      <div>
                        <span className="text-green-600 font-extrabold uppercase text-[10px] tracking-widest block mb-1">Our Brands</span>
                        <h4 className="text-xl font-bold text-gray-950">Authorized Supply</h4>
                        <p className="text-gray-700 text-sm leading-relaxed mt-2">
                          We use certified drip tubes and sprinkler parts from trusted Indian and global giants: <strong>Premier Irrigation Adritec</strong>, <strong>Jain Irrigation</strong>, and <strong>Netafim</strong>.
                        </p>
                      </div>
                      <button 
                        onClick={() => handleTabChange("subsidies")}
                        className="text-green-600 text-sm font-bold flex items-center gap-1.5 mt-4"
                      >
                        Ask About Government Subsidy <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Ground support strip */}
                <div className="bg-white rounded-3xl border border-gray-150 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <h4 className="text-xl font-bold text-gray-950">Government Subsidy Support (PDMC)</h4>
                    <p className="text-gray-600 text-sm sm:text-base mt-1">We assist you with fully detailed layouts, drawings, and invoice uploads to claim schemes.</p>
                  </div>
                  <button 
                    onClick={() => handleTabChange("subsidies")}
                    className="bg-green-600 hover:bg-green-500 text-white font-bold py-3.5 px-6 rounded-2xl transition-all text-sm shrink-0 flex items-center gap-2"
                  >
                    Check Subsidy Eligibility <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === "polyhouse" && (
              <motion.div
                key="tab-polyhouse"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-16"
              >
                {/* Intro */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <h2 className="text-3xl sm:text-4.5xl font-extrabold text-gray-950 tracking-tight">
                      Polyhouses Built to Last — Because Your Crops Can't Afford Anything Less
                    </h2>
                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                      A polyhouse extends your growing season, protects your crops from unpredictable weather, and helps you grow high-value produce that simply can't be done in open fields. We've been building polyhouses in West Bengal and neighbouring states, and we know how to design structures that hold up in our regional climate — the high humidity, heavy monsoon winds, and scorching heat.
                    </p>
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-md border border-gray-150">
                    <img 
                      src="https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=1200" 
                      alt="Greenhouse construction" 
                      className="w-full h-80 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Material breakdown */}
                <div className="space-y-8 pt-6">
                  <h3 className="text-2.5xl font-bold text-gray-900 border-b border-gray-200 pb-3">What Goes Into Our Polyhouses</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Item 1 */}
                    <div className="space-y-3">
                      <span className="text-green-600 font-extrabold text-lg">01. Structural Framework</span>
                      <h4 className="text-xl font-bold text-gray-950">Heavy-Duty Skeleton</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Foundation pipes, columns, arches, purlins, and gutters form the backbone. We outsource these components from top manufacturers and assemble them on-site. Designed to handle crop load, wind, and trellis.
                      </p>
                    </div>

                    {/* Item 2 */}
                    <div className="space-y-3">
                      <span className="text-green-600 font-extrabold text-lg">02. Covering Material</span>
                      <h4 className="text-xl font-bold text-gray-950">UV-Stabilized Polyethylene Film</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        We install heavy duty, UV-stabilized poly sheets to filter sunlight and protect capsicum or flowers from pests. Secured tightly using high-grade aluminium profiles and spring grippers.
                      </p>
                    </div>

                    {/* Item 3 */}
                    <div className="space-y-3">
                      <span className="text-green-600 font-extrabold text-lg">03. Ventilation Systems</span>
                      <h4 className="text-xl font-bold text-gray-950">Sufficient Air Exchange</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Heat accumulation inside is toxic. We build optimized manual or automated side and roof roll-up vents to allow natural breeze to vent warm air during afternoons.
                      </p>
                    </div>

                    {/* Item 4 */}
                    <div className="space-y-3">
                      <span className="text-green-600 font-extrabold text-lg">04. Foggers & Misting Inside</span>
                      <h4 className="text-xl font-bold text-gray-950">Climate Regulation</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        For humidity management and heat drop, we install reliable mist and fogger arrays inside the polyhouse.
                      </p>
                    </div>

                    {/* Item 5 */}
                    <div className="space-y-3">
                      <span className="text-green-600 font-extrabold text-lg">05. Internal Drip Irrigation</span>
                      <h4 className="text-xl font-bold text-gray-950">Integrated Drip Lines</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Every polyhouse is preconfigured with customized drip systems inside, making watering and soluble fertigation clean, fully automatic, and completely precise.
                      </p>
                    </div>

                    {/* Item 6 */}
                    <div className="space-y-3">
                      <span className="text-green-600 font-extrabold text-lg">06. Fan & Pad Cooling</span>
                      <h4 className="text-xl font-bold text-gray-950">Evaporative Cooling Systems</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        For delicate seeds or high-end summer harvests, we build standard cellulose cooling wet pads and industrial exhaust fans to drop interiors by up to 10°C.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Our Process - 6 Steps */}
                <div className="bg-gray-50 rounded-3.5xl p-8 sm:p-12 border border-gray-150">
                  <h3 className="text-2.5xl font-bold text-gray-950 text-center mb-12">Our 6-Step Polyhouse Process</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                      { step: "1", title: "Site Visit & Consultation", desc: "We visit your land, inspect soil levels and wind drafts, and discuss the size." },
                      { step: "2", title: "Design & Estimation", desc: "We prepare detailed layouts and transparent pricing sheets layout with zero hidden extras." },
                      { step: "3", title: "Material Procurement", desc: "We source certified GI structure pipes and poly films from reliable factories." },
                      { step: "4", title: "On-site Construction", desc: "Our own well-trained and employed technician crew builds the structure foundation on-site." },
                      { step: "5", title: "Systems Integration", desc: "We mount the ventilation rollers, internal drip, fogger nozzles, and testing lines." },
                      { step: "6", title: "System Handover", desc: "We walk you through every operational aspect of control and check performance before leaving." }
                    ].map((step, idx) => (
                      <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-150 relative shadow-sm">
                        <span className="absolute top-4 right-4 text-3xl font-black text-green-100 flex items-center justify-center bg-green-50 w-10 h-10 rounded-full">{step.step}</span>
                        <h4 className="font-extrabold text-gray-950 text-base sm:text-lg mb-2 pr-12">{step.title}</h4>
                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Geographical Coverage */}
                <div className="text-center bg-green-50 border border-green-100 p-8 rounded-3xl max-w-4xl mx-auto space-y-3">
                  <h4 className="text-xl font-bold text-gray-900">Where We Work</h4>
                  <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto text-sm sm:text-base">
                    We construct turnkey agricultural structures across <strong>West Bengal</strong> and extend into neighbouring states. Not sure if we cover your area? Give us a call and we'll tell you directly!
                  </p>
                  <div className="pt-2">
                    <Link to="/contact" className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-2xl text-sm inline-block">
                      Get a Free Site Consultation
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "solar" && (
              <motion.div
                key="tab-solar"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-16"
              >
                {/* Intro */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <h2 className="text-3xl sm:text-4.5xl font-extrabold text-gray-950 tracking-tight">
                      Solar Pumps That Work as Hard as You Do — Without the Electricity Bill
                    </h2>
                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                      Diesel costs keep rising. Grid electricity isn't always reliable. And if you're farming in a location where power supply is irregular, you already know how much a dead pump can cost you in a dry spell. Solar pumping systems solve all of this in one shot — and thanks to government subsidies, many farmers can access them at a fraction of the actual cost.
                    </p>
                    <p className="text-gray-700 text-base sm:text-lg">
                      We supply and install solar surface pumps and solar submersible pumps, taking care of the complete setup from the heavy galvanized mounting structures down to the pump motors.
                    </p>
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-md border border-gray-150">
                    <img 
                      src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200" 
                      alt="Solar panels on farm structure" 
                      className="w-full h-80 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Sub-categories */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                  {/* Surface Pumps */}
                  <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4">
                    <div className="bg-amber-50 text-amber-600 p-3.5 rounded-2xl w-fit">
                      <Sun className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-950">Solar Surface Pumps</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Surface pump setups sit above the water level and draw cleanly from open sources like rivers, ponds, storage canals, or shallow surface rings. Sourced entirely from reputed brands.
                    </p>
                    <p className="text-xs text-gray-500 font-bold">
                      Includes: Solar PV modules, MPPT controllers, pump motor, suction piping, and MMS.
                    </p>
                  </div>

                  {/* Submersible Pumps */}
                  <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4">
                    <div className="bg-amber-50 text-yellow-600 p-3.5 rounded-2xl w-fit">
                      <CloudRain className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-950">Solar Submersible Pumps</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Designed to reside down in narrow borewells or deep agricultural wells. Highly powerful units suited for districts where the ground water table drops low in pre-monsoon.
                    </p>
                    <p className="text-xs text-gray-500 font-bold">
                      Includes: Deep submersible pump unit, rising main pipes, copper wiring, and controllers.
                    </p>
                  </div>

                  {/* Mounting structure */}
                  <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4">
                    <div className="bg-emerald-50 text-emerald-600 p-3.5 rounded-2xl w-fit">
                      <Shield className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-950">Module Mounting Structures (MMS)</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      The PV panel stand is crucial. A weak structure shifts, rusts, or collapses under regional storm winds. We fabricate our own custom MMS using quality galvanized iron, cutting it carefully to lock in optimal solar tilt angles.
                    </p>
                    <p className="text-xs text-gray-500 font-bold">
                      Features: High wind rating, zero rust corrosion, direct factory GI sizing.
                    </p>
                  </div>
                </div>

                {/* Setup type difference */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50 rounded-3xl p-8 border border-gray-150">
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-gray-950">Option A: Government Subsidy Support</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Eligible farmers and groups can apply for grand subsidies under the <strong>PM-KUSUM (Component B)</strong> scheme. We provide complete documentation guidance, eligibility checking, and install compliant products to make sure state inspectors sign off without delays.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-gray-950">Option B: Private Pump Installations</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      For clients or estates that don't meet strict government subsidy criteria or prefer to skip processing wait times entirely — we do competitive private installations using identical materials on immediate schedules.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "subsidies" && (
              <motion.div
                key="tab-subsidies"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-16"
              >
                {/* Intro */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div className="space-y-6">
                    <span className="text-green-600 font-bold bg-green-50 px-4 py-1 rounded-full text-xs">Direct Bureaucracy Help</span>
                    <h2 className="text-3xl sm:text-4.5xl font-extrabold text-gray-950 tracking-tight leading-tight">
                      You May Be Eligible for a Government Subsidy. Let Us Help You Find Out.
                    </h2>
                    <p className="text-gray-750 text-base leading-relaxed">
                      The Indian central government and the West Bengal state government offer extensive financial backing for micro irrigation, solar pumping, and protective structures. However, preparing engineering layouts, land ownership submissions, and coordinating with departments takes precious farming time.
                    </p>
                    <p className="text-gray-750 text-base leading-relaxed">
                      That is where we come in. We handle compliant layout designs and document checking as part of our core delivery. No extra support consulting charges.
                    </p>

                    <div className="space-y-4 pt-2">
                      <h4 className="font-bold text-gray-900">Schemes We regularly facilitate:</h4>
                      <ul className="space-y-3.5">
                        <li className="flex gap-3 items-start">
                          <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                          <div>
                            <strong>PDMC (PM Krishi Sinchayee Yojana components)</strong>
                            <p className="text-gray-605 text-sm">Targeted micro irrigation (drip and sprinkler sets) support for small and marginal landholders.</p>
                          </div>
                        </li>
                        <li className="flex gap-3 items-start">
                          <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                          <div>
                            <strong>PM-KUSUM (Component B)</strong>
                            <p className="text-gray-605 text-sm">Standalone solar agriculture water pumps, subsidizing up to 60-70% of the equipment costs.</p>
                          </div>
                        </li>
                        <li className="flex gap-3 items-start">
                          <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                          <div>
                            <strong>West Bengal State-Level Programs</strong>
                            <p className="text-gray-605 text-sm">Special local schemes for green greenhouse setups, water tanks, and area-specific horticulture crops.</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Estimator Tool Widget */}
                  <div className="bg-white rounded-3.5xl p-8 border border-gray-150 shadow-md space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 p-2.5 rounded-xl text-green-600">
                        <Calculator className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-extrabold text-gray-950 leading-none">Instant Subsidy Estimator</h4>
                        <span className="text-xs text-gray-500 font-bold uppercase mt-1 block">Estimate your rates</span>
                      </div>
                    </div>

                    <form onSubmit={calculateSubsidy} className="space-y-4">
                      {/* District */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">District (West Bengal)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Nadia, Bankura, Hooghly"
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          className="w-full border border-gray-200 py-3 px-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                          required
                        />
                      </div>

                      {/* Land */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Land size</label>
                          <input 
                            type="number" 
                            placeholder="e.g. 2"
                            value={landholding}
                            onChange={(e) => setLandholding(e.target.value)}
                            className="w-full border border-gray-200 py-3 px-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Unit</label>
                          <select 
                            value={landUnit}
                            onChange={(e) => setLandUnit(e.target.value)}
                            className="w-full border border-gray-200 py-3 px-3 rounded-xl text-sm focus:outline-none focus:ring-2"
                          >
                            <option>Acres</option>
                            <option>Bighas</option>
                            <option>Hectares</option>
                          </select>
                        </div>
                      </div>

                      {/* Setup list */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Interested In</label>
                        <select 
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="w-full border border-gray-200 py-3 px-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                        >
                          <option>Drip Irrigation</option>
                          <option>Sprinkler Irrigation</option>
                          <option>Solar Pumping System</option>
                          <option>Polyhouse Construction</option>
                        </select>
                      </div>

                      {/* Farmer cat */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Farmer Category</label>
                        <div className="flex gap-4 pt-1">
                          {["Small / Marginal Farmer", "General Category"].map((item) => (
                            <label key={item} className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                              <input 
                                type="radio" 
                                name="farmer_cat" 
                                checked={category === item}
                                onChange={() => setCategory(item)}
                                className="text-green-600 focus:ring-green-600"
                              />
                              <span>{item}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3.5 rounded-xl text-sm transition-all shadow-md mt-2 flex items-center justify-center gap-2"
                      >
                        <Calculator className="w-4 h-4" /> Estimate Potential Support
                      </button>
                    </form>

                    {/* Result panel */}
                    <AnimatePresence>
                      {estimationResult && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="bg-green-50 p-6 rounded-2xl border border-green-200 space-y-3.5 text-sm"
                        >
                          <div className="flex justify-between items-center pb-2 border-b border-green-200">
                            <span className="font-extrabold text-green-900 text-base">Estimated Subsidy:</span>
                            <span className="text-lg font-black text-green-700 bg-white px-3 py-1 rounded-lg border border-green-350">{estimationResult.percent}</span>
                          </div>
                          <div>
                            <span className="text-xs text-gray-400 font-bold uppercase">Relevant Scheme</span>
                            <p className="font-bold text-gray-800 text-xs mt-0.5">{estimationResult.scheme}</p>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed border-t border-green-150 pt-2">{estimationResult.desc}</p>
                          
                          <a 
                            href={`https://wa.me/${phoneNo.replace(/[+\s]/g, '')}?text=${encodeURIComponent(whatsappMsg(estimationResult))}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-3 px-4 rounded-xl text-xs w-full text-center block transition-colors shadow-sm"
                          >
                            Send Details to WhatsApp for Free Help
                          </a>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Ground rules helper */}
                <div className="bg-white p-8 rounded-3.5xl border border-gray-150 space-y-4">
                  <h4 className="text-xl font-bold text-gray-950">How We Help You Step-By-Step:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4">
                    <div className="space-y-1">
                      <span className="font-black text-green-600 text-[11px] block uppercase tracking-widest">Step 1</span>
                      <h5 className="font-bold text-gray-900">Eligibility Check</h5>
                      <p className="text-gray-600 text-xs">We verify your land ownership map records and category thresholds honestly.</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-black text-green-600 text-[11px] block uppercase tracking-widest">Step 2</span>
                      <h5 className="font-bold text-gray-900">Document Preparation</h5>
                      <p className="text-gray-600 text-xs text-justify">We prepare drawings and estimate certificates meeting strict department formats.</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-black text-green-600 text-[11px] block uppercase tracking-widest">Step 3</span>
                      <h5 className="font-bold text-gray-900">Liaison Support</h5>
                      <p className="text-gray-600 text-xs text-justify">We assist with submission coordination to minimize procedural clearance delay.</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-black text-green-600 text-[11px] block uppercase tracking-widest">Step 4</span>
                      <h5 className="font-bold text-gray-900">Compliant Install</h5>
                      <p className="text-gray-600 text-xs">We install ISI-marked original dealer machinery so verification gets certified smoothly.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
