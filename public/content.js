export const SAFETY = "This guide is for education only. Always use a qualified electrician for electrical installation, alteration and repair. UK mains electricity can cause fatal electric shock and fire.";

export const topics = [
{
 id:"supply", short:"Your home's supply", title:"How electricity reaches your home", icon:"⚡", color:"#ffcf33", tint:"#fff5c9",
 summary:"Follow the journey from the street to every circuit in a UK home.",
 keywords:"supply electricity meter cutout cut-out fuse service head dno voltage 230 hz basics colours colors wiring colours brown blue red black old wires twin earth",
 intro:"Most UK homes receive a single-phase supply rated at 230 volts and 50 hertz. Electricity passes through the network operator's equipment and your energy meter before the consumer unit divides it into separate circuits.",
 parts:[
  {name:"Service cut-out", text:"The incoming cable from the distribution network operator ends at the service cut-out, which contains the main supply fuse. This equipment is sealed. Only the network operator should work on it."},
  {name:"Electricity meter", text:"The meter measures the energy your home uses in kilowatt-hours. Your energy supplier is responsible for the meter, and its seals should remain intact."},
  {name:"Consumer unit", text:"Often called the fuse board, the consumer unit distributes electricity to lighting, sockets and dedicated appliance circuits. It also disconnects circuits when a fault occurs."},
  {name:"Final circuits", text:"Each final circuit carries electricity to a group of lights, sockets or a single high-power appliance. Separating circuits means a fault in one area need not switch off the whole house."}
 ],
 steps:[
  ["Survey the incoming supply","An electrician identifies the type of supply, the earthing arrangement and the capacity available. They record the location of the cut-out and meter and check for visible damage."],
  ["Identify every source of electricity","Solar panels, home batteries, generators and uninterruptible supplies can feed parts of the installation. The electrician identifies all of them before isolating anything."],
  ["Calculate the household demand","The electrician estimates the maximum demand, allowing for lighting, sockets, cooking, heating and any planned additions such as an electric vehicle charger."],
  ["Agree any changes to supply equipment","If the cut-out, meter tails or earthing need attention, the electrician coordinates with the distribution network operator or energy supplier. Householders should never break the seals on this equipment."]
 ],
 details:[
  {title:"Line, neutral and earth", text:"The line conductor carries voltage to equipment. The neutral conductor completes the normal circuit. The protective earth conductor provides a path for fault current so that protective devices can disconnect the supply."},
  {title:"Modern and older wire colours", text:"Modern UK fixed wiring uses brown for line, blue for neutral and green-and-yellow for earth. Older installations commonly use red for line and black for neutral, with green or green-and-yellow earth. A blue or black conductor can also be a switched line, identified by sleeving, so colour alone never proves that a wire is safe."},
  {title:"Twin and earth cable", text:"Much of the fixed wiring in UK homes is flat twin and earth cable. A grey outer sheath covers an insulated line conductor, an insulated neutral conductor and a bare protective conductor, which is covered with green-and-yellow sleeving where it terminates."}
 ],
 facts:[["230 V","Nominal supply"],["50 Hz","Alternating current"],["3","Conductors in a typical circuit"]],
 questions:["What is the earthing arrangement of my home?","Is the existing supply large enough for my plans?","Who needs to be contacted if the meter or cut-out needs changing?"],
 video:[
  "Electricity reaches most UK homes through a service cable from the local distribution network.",
  "It passes through the sealed service cut-out and the electricity meter, which records the energy used.",
  "The consumer unit then divides the supply into separate circuits for lights, sockets and appliances.",
  "Modern wiring uses brown for line, blue for neutral, and green and yellow for protective earth."
 ],
 quiz:{q:"Which colour is the line conductor in modern UK fixed wiring?", options:["Blue","Brown","Green and yellow"], answer:1, why:"Modern line conductors are brown. Neutral is blue, and protective earth is green and yellow."}
},
{
 id:"consumer-units", short:"Consumer units", title:"Installing or replacing a consumer unit", icon:"▦", color:"#ff8a65", tint:"#ffe8df",
 summary:"See what happens inside the fuse board and how an electrician replaces one.",
 keywords:"consumer unit units circuit board boards fuse board fuseboard fuse box breaker breakers mcb rcd rcbo spd afdd surge trip tripping trips tripped main switch",
 intro:"A consumer unit is the control centre of your home's wiring. Replacing an old fuse board can improve protection, but the electrician must first check that the existing circuits are suitable for the new equipment.",
 parts:[
  {name:"Main switch", text:"The main switch turns off the consumer unit's outgoing circuits. The incoming meter tails and the supply side of the main switch can remain live even when this switch is off."},
  {name:"Surge protective device", text:"A surge protective device, or SPD, limits short bursts of excess voltage caused by events such as lightning or switching on the network. The electrician assesses whether one is required."},
  {name:"RCBOs", text:"A residual current breaker with overcurrent protection combines two functions. It disconnects overloads and short circuits, and it detects current leaking to earth. A fault usually affects only the circuit it protects."},
  {name:"MCBs and RCDs", text:"A miniature circuit breaker protects cables against overloads and short circuits. A residual current device detects an imbalance between line and neutral current. A 30 mA RCD provides additional protection against electric shock."},
  {name:"Earth and neutral bars", text:"Separate bars collect the protective earth conductors and, depending on the design, neutral conductors. Each circuit's conductors must match its protective device. Mixed neutrals can cause unexplained tripping."}
 ],
 steps:[
  ["Inspect and test the existing installation","Before recommending a replacement, the electrician tests the existing circuits and checks earthing and bonding. If tests reveal dangerous defects, those defects need to be corrected before or during the upgrade."],
  ["Design the new board","The electrician chooses an enclosure suitable for the location, normally a metal consumer unit in a domestic home, and selects protective devices. They consider RCBOs, surge protection and arc fault detection devices, which detect dangerous electrical arcing."],
  ["Prepare the household for the outage","You agree a time when the power will be off. Tell the electrician about medical equipment, alarms, freezers or anyone who depends on electrically powered devices."],
  ["Isolate and prove the supply is dead","The electrician isolates all sources, locks off the isolation point and displays a warning notice. They prove their voltage indicator works, test that the conductors are dead, and prove the indicator again. If the supply itself must be disconnected, the network operator may be involved."],
  ["Remove the old board and fit the new one","The electrician removes the old enclosure, mounts the new consumer unit, and connects each identified circuit. They check that connections are secure and that cable entries preserve the enclosure's protection."],
  ["Test, label and certify","The electrician carries out dead tests before restoring power, then live and functional tests. Every circuit is labelled clearly. You receive an Electrical Installation Certificate and, where applicable, a building regulations compliance certificate."]
 ],
 details:[
  {title:"When replacement may be needed", text:"Reasons include damaged or overheated equipment, obsolete protective devices, missing RCD protection, a full rewire, or insufficient capacity for new circuits. An older board is not automatically unsafe; an inspection establishes its condition."},
  {title:"If a breaker keeps tripping", text:"A trip means a protective device has detected a problem. If it is safe to do so, unplug portable appliances on the affected circuit. If the device trips again, or you notice burning smells, heat or scorch marks, leave it off and contact a qualified electrician."},
  {title:"Notification", text:"Replacing a consumer unit is notifiable building work in England and Wales. In Scotland, the electrician checks the requirements with the local authority building standards service. A registered electrician can explain which documents you will receive."}
 ],
 facts:[["MCB","Overload and short circuit"],["RCD","Earth leakage"],["RCBO","Both protections combined"]],
 questions:["Have you tested my existing circuits before quoting?","Will each circuit have its own RCBO?","Which certificates will I receive?"],
 video:[
  "A consumer unit, or fuse board, distributes electricity and protects each circuit against faults.",
  "Before replacing one, a qualified electrician tests the existing wiring, earthing and bonding.",
  "The electrician isolates and locks off every source of electricity, then proves that the circuit is dead.",
  "After fitting the new board, the electrician tests every circuit, labels the board and issues a certificate."
 ],
 quiz:{q:"What does an RCBO protect against?", options:["Only water damage","Overcurrent and earth leakage","Low electricity bills"], answer:1, why:"An RCBO combines the overcurrent protection of an MCB with the residual current protection of an RCD."}
},
{
 id:"rewiring", short:"Rewiring", title:"Full and partial rewiring", icon:"⌂", color:"#8b7cf6", tint:"#ece9ff",
 summary:"Understand the stages of a rewire, from the first survey to the final certificate.",
 keywords:"rewire rewiring rewired wires wiring old rubber first fix second fix cables cable routes plaster joists full partial renovation",
 intro:"Rewiring replaces some or all of a home's fixed electrical cables and accessories. It is usually planned alongside other building work because cables run beneath floors, through ceilings and inside walls.",
 parts:[
  {name:"New consumer unit", text:"A full rewire normally includes a new consumer unit. During a staged rewire, temporary arrangements may allow some circuits to remain in use while others are replaced."},
  {name:"First-fix cables", text:"During the first fix, the electrician installs cables and back boxes before walls and floors are closed. Cables are routed to avoid damage and are protected where they pass through building materials."},
  {name:"Safe cable zones", text:"Cables buried less than 50 mm deep in a wall generally run vertically or horizontally from an accessory, or within 150 mm of the top of the wall or a corner, with additional RCD protection. Mechanical protection is another permitted approach."},
  {name:"Second-fix accessories", text:"After plastering, the electrician fits sockets, switches and light fittings. Final testing and certification follow before the installation is handed over."}
 ],
 steps:[
  ["Survey and agree the design","The electrician inspects the property and discusses where you need sockets, lights and appliances. You agree whether the work is a full rewire or a partial one, and who is responsible for making good walls and decorating."],
  ["Plan for living through the work","Clear access to walls, floors and the loft. Discuss dust, pets, working hours and periods without power. Some households move out during a full rewire."],
  ["Isolate and begin the first fix","The electrician makes the relevant circuits safe, lifts floorboards where needed and prepares cable routes. They install back boxes and run new cables through walls, floors and ceilings."],
  ["Protect cables and the building","Cables under floors or above ceilings are positioned or protected to reduce the risk of penetration by nails and screws. Holes and notches in joists must preserve structural strength, and openings through fire-separating walls or floors need suitable fire sealing."],
  ["Test before covering","The electrician inspects and tests cables while they are still accessible. Photographs of cable routes can be useful later, although they do not replace proper precautions when drilling."],
  ["Complete the second fix","Once plastering and other building work allow it, the electrician connects and fits the accessories, consumer unit and light fittings. Old cables are disconnected or removed, depending on what was agreed."],
  ["Inspect, test and hand over","The completed installation undergoes a full sequence of inspection and testing. The electrician labels the circuits, explains how to operate the protective devices and provides certificates."]
 ],
 details:[
  {title:"Signs a rewire may be needed", text:"Deteriorating rubber or fabric insulation, frequent faults, a lack of earthing, overheating accessories and extensive alterations can all indicate that rewiring should be considered. An Electrical Installation Condition Report helps establish the actual condition."},
  {title:"Full versus partial rewiring", text:"A full rewire replaces the wiring throughout the home. A partial rewire covers selected rooms or circuits. When old and new wiring meet, the electrician checks that the existing installation remains safe and compatible."},
  {title:"Older buildings", text:"Listed buildings and homes with solid walls, lath and plaster, or materials that may contain asbestos need extra planning. The electrician and other trades should agree how to minimise damage and manage hazardous materials."}
 ],
 facts:[["1","Survey and design"],["2","First fix and second fix"],["3","Test and certify"]],
 questions:["Does your quote include making good and removing old cables?","How long will the power be off?","Will you provide a plan or photographs of the new circuits?"],
 video:[
  "A rewire begins with a survey, where the electrician and householder agree the layout of the new circuits.",
  "During the first fix, the electrician installs cables and back boxes along protected routes.",
  "The cables are inspected and tested before walls and floors are closed.",
  "In the second fix, sockets, switches and lights are fitted, followed by final testing and certification."
 ],
 quiz:{q:"What normally happens during the first fix?", options:["Cables and back boxes are installed","The final certificate is issued","Decorations are completed"], answer:0, why:"The first fix installs cables and back boxes before surfaces are closed. Accessories are fitted during the second fix."}
},
{
 id:"lighting", short:"Lighting", title:"Installing light fittings and switches", icon:"☼", color:"#ffb000", tint:"#fff1c2",
 summary:"Explore ceiling lights, downlights, dimmers and two-way switching.",
 keywords:"light lights lighting lighting fitting fittings lamp lamps pendant ceiling downlight downlights spotlight spotlights dimmer dimmers switch switches two-way led bulb chandelier",
 intro:"Lighting circuits supply ceiling roses, pendants, wall lights and downlights. An electrician checks the circuit, the weight and type of each fitting, and its suitability for the room.",
 parts:[
  {name:"Lighting circuit", text:"Domestic lighting is commonly a radial circuit, often using 1 mm² or 1.5 mm² cable with a 6 A or 10 A protective device. The electrician selects the actual cable and protection by calculation."},
  {name:"Wall switch", text:"A switch controls the line conductor feeding the light. Turning a light switch off does not prove that the fitting is isolated, because other conductors at the fitting may still be live."},
  {name:"Two-way switching", text:"Two-way switches let you control the same light from two places, such as the top and bottom of a staircase. Intermediate switches can add further control points."},
  {name:"Light fitting", text:"A Class I fitting relies on a protective earth connection. A Class II fitting is double insulated and does not require an earth connection to the fitting itself, but the circuit's earth conductor still needs to be made safe."},
  {name:"Recessed downlights", text:"Downlights need enough clearance from insulation or suitable covers, and may need to preserve the fire resistance of the ceiling. The electrician follows the manufacturer's instructions."}
 ],
 steps:[
  ["Choose suitable fittings","The electrician checks the location, lamp type, fitting weight and environmental rating. Bathrooms and outdoor areas need fittings suitable for moisture, and dimmable lights need compatible dimmers."],
  ["Check the circuit design","For additional lighting points, the electrician confirms that the existing circuit can support them or designs a new circuit. They also consider smoke alarms, which may be interconnected and have separate requirements."],
  ["Carry out safe isolation","The circuit is isolated, locked off and proved dead at the place of work. The electrician accounts for any other circuits that may pass through the same ceiling rose or enclosure."],
  ["Install cables and supports","New lighting points are wired along suitable routes. Heavy pendants and chandeliers need fixings capable of supporting their weight, independent of the electrical connections."],
  ["Connect and mount the fitting","The electrician makes the connections according to the fitting's instructions, secures the fitting and checks that no conductors are trapped or left exposed."],
  ["Test and restore","Tests confirm protective conductor continuity, insulation, polarity and correct operation of switches and dimmers. The electrician then restores the circuit and provides any required certification."]
 ],
 details:[
  {title:"LED lighting and dimmers", text:"LEDs use much less power than traditional lamps. Flickering can result from an incompatible dimmer, too few lamps for the dimmer's minimum load, or a fault. An electrician can diagnose persistent problems."},
  {title:"Replacing a similar fitting", text:"A like-for-like replacement is often non-notifiable in England, but it still involves electrical connections and must be safe. Use a qualified electrician, particularly where the existing wiring is old or its arrangement is unclear."},
  {title:"Emergency and escape lighting", text:"Some homes, especially houses in multiple occupation and shared buildings, need emergency lighting. Requirements depend on the building and the UK nation, so the electrician or building control should confirm them."}
 ],
 facts:[["Class I","Protective earth required"],["Class II","Double insulated"],["IP","Protection from solids and water"]],
 questions:["Are these fittings suitable for the ceiling and the room?","Will my existing dimmer work with LED lamps?","Does the ceiling need fire-rated downlights?"],
 video:[
  "A lighting circuit connects the consumer unit to light fittings through one or more switches.",
  "Two-way switching allows the same light to be controlled from two places, such as either end of a staircase.",
  "A qualified electrician isolates the circuit and proves it dead before fitting or replacing a light.",
  "The electrician checks the fitting's support, earthing and suitability, then tests the lighting circuit."
 ],
 quiz:{q:"Does turning off a wall light switch prove the fitting is safe to work on?", options:["Yes, always","Only for LED lights","No, the circuit must be isolated and proved dead"], answer:2, why:"Other conductors at the light fitting may remain live. Electricians isolate the supply and prove the absence of voltage."}
},
{
 id:"sockets", short:"Sockets and plugs", title:"Installing sockets and understanding plugs", icon:"◉", color:"#2ec4b6", tint:"#d9f7f3",
 summary:"Compare ring and radial circuits and learn how UK sockets and plugs work.",
 keywords:"socket sockets plug plugs outlet outlets power point points ring radial spur fused connection fcu extension extensions overload 13a usb",
 intro:"UK socket outlets to BS 1363 accept fused three-pin plugs. They are usually supplied by ring final circuits or radial circuits, both of which an electrician designs around the expected load.",
 parts:[
  {name:"Ring final circuit", text:"In a ring final circuit, the cable leaves the consumer unit, passes through the sockets and returns to the same protective device. A common arrangement is 2.5 mm² cable protected by a 32 A device."},
  {name:"Radial circuit", text:"A radial circuit starts at the consumer unit and runs to successive sockets without returning. Common examples use 2.5 mm² cable on a 20 A device or 4 mm² cable on a 32 A device, subject to design."},
  {name:"Spur and fused connection unit", text:"A spur branches from a circuit to supply an additional point. A fused connection unit can supply a fixed appliance or a smaller branch, with a fuse selected to protect it."},
  {name:"UK socket outlet", text:"A BS 1363 socket has shutters over the line and neutral openings. The longer earth pin of the plug normally opens these shutters. Sockets for general use generally require 30 mA RCD additional protection."},
  {name:"UK plug", text:"A standard UK plug contains a fuse, commonly 3 A for low-power appliances or 13 A for higher-power ones. The fuse protects the appliance's flexible cord and should match the appliance manufacturer's instructions."}
 ],
 steps:[
  ["Plan positions and usage","The electrician discusses appliances, furniture and accessibility. In new homes in England, guidance commonly places switches and sockets between 450 mm and 1200 mm above the floor so they are easier to reach."],
  ["Assess the existing circuit","Before adding a socket, the electrician identifies the circuit type and tests its condition. If the circuit is unsuitable or already heavily loaded, a new circuit may be needed."],
  ["Isolate the circuit","The electrician isolates, locks off and proves dead the circuit, checking for other supplies that could be present in the same box."],
  ["Prepare the back box and cable route","The back box must suit the wall and provide enough space for the conductors. The electrician routes the cable through safe zones or provides mechanical protection, and preserves fire separation where required."],
  ["Fit the socket","The electrician connects the conductors to the correct terminals, secures the faceplate and checks that the socket sits firmly without strain on the cable."],
  ["Verify and document","Testing includes continuity, insulation resistance, polarity, earth fault loop impedance and RCD operation as applicable. An addition to an existing circuit is usually recorded on a Minor Electrical Installation Works Certificate."]
 ],
 details:[
  {title:"Why ring continuity matters", text:"A broken conductor in a ring can leave sockets working while overloading the remaining cable. Electricians therefore measure the continuity of ring final circuits rather than relying on whether an appliance turns on."},
  {title:"Extensions and adaptors", text:"Use extension leads within their marked rating, unwind cable reels before use at high loads, and avoid chaining one extension from another. If you regularly need more sockets, ask an electrician about adding fixed ones."},
  {title:"Warning signs", text:"Scorch marks, buzzing, loose plugs, cracked faceplates or sockets that feel hot are reasons to stop using the socket and call a qualified electrician."}
 ],
 facts:[["13 A","Maximum UK plug rating"],["Ring","Cable returns to the board"],["Radial","Cable ends at the last point"]],
 questions:["Is this a ring or a radial circuit?","Can the existing circuit support another socket?","Will I receive a Minor Electrical Installation Works Certificate?"],
 video:[
  "UK sockets are commonly supplied by either a ring final circuit or a radial circuit.",
  "A ring circuit leaves the consumer unit and returns to it, while a radial circuit ends at its last point.",
  "Before adding a socket, a qualified electrician tests the existing circuit and isolates it safely.",
  "The new socket is then tested, and the electrician records the work on the appropriate certificate."
 ],
 quiz:{q:"What is the main purpose of the fuse inside a UK plug?", options:["To protect the appliance's flexible cord","To reduce the electricity bill","To increase the voltage"], answer:0, why:"The plug fuse protects the flexible cord. Its rating should follow the appliance manufacturer's instructions."}
},
{
 id:"earthing", short:"Earthing and bonding", title:"Earthing and protective bonding", icon:"⏚", color:"#65b741", tint:"#e6f5d9",
 summary:"Learn how faults are cleared and why metal pipes are bonded.",
 keywords:"earthing earth earths bonding bonded bond pipes gas water tn-s tn-c-s pme tt electrode fault metal",
 intro:"Earthing and bonding work together to reduce the risk of electric shock. Earthing connects exposed metal parts of electrical equipment to earth, while bonding keeps other metalwork at a similar electrical potential.",
 parts:[
  {name:"Main earthing terminal", text:"The main earthing terminal is the central connection for the installation's protective conductors. It links to the supply earth or to an earth electrode."},
  {name:"Circuit protective conductors", text:"These conductors connect the exposed metal parts of equipment back to the main earthing terminal, allowing protective devices to disconnect a fault automatically."},
  {name:"Water pipe bonding", text:"Main protective bonding connects incoming metallic water services to the main earthing terminal, usually close to where the service enters the building."},
  {name:"Gas pipe bonding", text:"Incoming metallic gas services are also bonded where required. The bonding connection is made on the consumer's side of the gas installation, and bonding labels identify the connection."},
  {name:"Earth electrode", text:"In a TT system, the property has its own earth electrode, often a rod driven into the ground. RCDs are particularly important for disconnecting faults in this arrangement."}
 ],
 steps:[
  ["Identify the earthing system","The electrician determines whether the supply is TN-S, TN-C-S or TT and confirms the arrangement with the network operator if necessary."],
  ["Measure the existing earth","Tests establish whether the earthing connection is effective. The electrician also checks the size and condition of the earthing conductor."],
  ["Identify services that need bonding","The electrician traces incoming water, gas and other metallic services to see which could introduce a potential from outside the building."],
  ["Install or upgrade connections","With the installation made safe as required, the electrician fits appropriately sized conductors and durable clamps, and adds labels warning that the connections must not be removed."],
  ["Verify continuity","The electrician tests continuity and records the results. Any missing or unsuitable supply-side earthing is referred to the distribution network operator."]
 ],
 details:[
  {title:"TN-S", text:"The supply provides a separate neutral and a separate protective earth throughout. The protective earth may be the metallic sheath of the incoming supply cable."},
  {title:"TN-C-S", text:"The supply uses a combined neutral and earth conductor for part of its length, separating them at the property. This is often called protective multiple earthing, or PME. It affects the design of some outdoor and electric vehicle charging installations."},
  {title:"TT", text:"The installation relies on a local earth electrode. Because the resistance of the ground is relatively high, residual current devices provide the necessary fault protection."},
  {title:"Supplementary bonding", text:"Supplementary bonding links metal parts within a particular location, such as a bathroom, when other protective measures do not make it unnecessary. The electrician decides this from inspection and test results."}
 ],
 facts:[["TN-S","Separate supply earth"],["TN-C-S","Combined supply neutral and earth"],["TT","Local earth electrode"]],
 questions:["Which earthing system does my home have?","Are the water and gas services bonded correctly?","Will any changes affect outdoor equipment?"],
 video:[
  "Earthing gives fault current a path back to the source, so a protective device can disconnect the circuit.",
  "Main protective bonding connects incoming metal water and gas pipes to the main earthing terminal.",
  "UK homes commonly have a TN-S, TN-C-S or TT earthing system.",
  "A qualified electrician identifies the system and tests both earthing and bonding."
 ],
 quiz:{q:"What does main protective bonding connect?", options:["Two lighting switches","Incoming metallic services to the main earthing terminal","A plug to an extension lead"], answer:1, why:"Main protective bonding connects incoming metallic services, such as water and gas pipes, to the main earthing terminal."}
},
{
 id:"bathrooms", short:"Bathrooms", title:"Bathrooms and electric showers", icon:"≈", color:"#3fa7f5", tint:"#ddf2ff",
 summary:"See how water changes the rules for lights, fans, sockets and showers.",
 keywords:"bathroom bathrooms bath shower showers wet water zones zone fan extractor ip rating shaver toilet",
 intro:"Water reduces the resistance of the human body, so bathrooms have stricter electrical requirements. BS 7671 divides the area around baths and showers into zones that determine which equipment can be installed.",
 parts:[
  {name:"Zone 0", text:"Zone 0 is the inside of the bath or shower basin. Only specially designed equipment is permitted, using separated extra-low voltage of no more than 12 V AC or 30 V DC and protection against temporary immersion."},
  {name:"Zone 1", text:"Zone 1 extends above the bath or shower to 2.25 m above the floor, or to a higher fixed shower head. Equipment must be suitable for this zone and generally needs at least IPX4 protection against splashing."},
  {name:"Zone 2", text:"Zone 2 extends 0.6 m horizontally beyond Zone 1. Equipment generally needs at least IPX4 protection. A shower without a basin has an extended Zone 1 and no Zone 2."},
  {name:"Outside the zones", text:"Outside the zones, more equipment is possible, but restrictions remain. Ordinary 230 V sockets must generally be at least 3 m horizontally from the boundary of Zone 1. A compliant shaver supply unit is a separate case."},
  {name:"Electric shower circuit", text:"An electric shower usually has its own dedicated circuit because it draws a high current. The electrician sizes the cable and protective device for the shower's rating and the installation conditions."}
 ],
 steps:[
  ["Map the bathroom zones","The electrician marks the bath, shower and fixed water outlets on a plan and determines the zones. Moving a bath or changing to a walk-in shower can change those zones."],
  ["Select equipment","Lights, extractor fans, heated towel rails and showers are chosen for their zone, water protection and manufacturer requirements."],
  ["Check supply capacity","For a new electric shower, the electrician checks the capacity of the incoming supply and consumer unit. A typical shower can be one of the largest electrical loads in the home."],
  ["Isolate and install","The electrician isolates all relevant circuits, installs the cables and mounts the equipment. They coordinate with the plumber where equipment needs both water and electricity."],
  ["Assess protection and bonding","The electrician verifies 30 mA RCD protection for the circuits serving the bathroom and checks whether supplementary bonding is required."],
  ["Test, notify and certify","The installation is tested before use. In England, additions and alterations within the defined special location around a bath or shower are notifiable, as is any new circuit."]
 ],
 details:[
  {title:"Reading an IP rating", text:"An IP code describes protection against solids and water. In IPX4, the X means no solid-particle rating is stated, and 4 means protection against splashing water. IPX7 means protection against temporary immersion."},
  {title:"Shower power and current", text:"Current is approximately power divided by voltage. A 9.5 kW shower at 230 V draws about 41 A. This illustrates why showers need a carefully designed dedicated circuit."},
  {title:"Extractor fans", text:"Extractor fans control moisture and condensation. Some run on after the light is switched off and need a permanent supply as well as a switched one, which the electrician takes into account during isolation."}
 ],
 facts:[["2.25 m","Usual height of zones"],["0.6 m","Width of Zone 2"],["30 mA","Additional RCD protection"]],
 questions:["Which zone will each fitting occupy?","Can my supply support the shower I have chosen?","Is this work notifiable where I live?"],
 video:[
  "Bathrooms are divided into zones because water increases the risk of electric shock.",
  "Zone zero is inside the bath or shower. Zone one is above it, and zone two extends a further sixty centimetres.",
  "An electric shower normally needs a dedicated circuit designed for its high power.",
  "A qualified electrician selects suitable equipment, checks protection and tests the completed installation."
 ],
 quiz:{q:"How far does Zone 2 normally extend beyond Zone 1?", options:["0.6 m","3 m","6 m"], answer:0, why:"Zone 2 extends 0.6 metres horizontally beyond Zone 1."}
},
{
 id:"kitchens", short:"Kitchens and heating", title:"Kitchens, cookers and fixed appliances", icon:"♨", color:"#f56f9f", tint:"#ffe5ef",
 summary:"Understand dedicated circuits for cookers, hobs, boilers and heaters.",
 keywords:"kitchen kitchens cooker cookers oven ovens hob hobs induction boiler heating heater heaters immersion fixed appliances appliance dishwasher washing machine extractor",
 intro:"Kitchens combine high-power appliances, water and many socket outlets. Electricians often divide the kitchen across several circuits so that cooking, heating and everyday appliances have suitable supplies.",
 parts:[
  {name:"Cooker circuit", text:"An electric cooker or induction hob often has a dedicated radial circuit. The electrician calculates demand from the appliance rating and applies the diversity allowances permitted by the wiring regulations."},
  {name:"Cooker control switch", text:"A local control switch allows the cooking appliance to be isolated. Its position must remain accessible without reaching over a hot hob."},
  {name:"Fused connection units", text:"Dishwashers, washing machines and extractor hoods may be supplied through accessible fused connection units or plugs, allowing each appliance to be isolated for maintenance."},
  {name:"Worktop sockets", text:"Worktop sockets should be positioned with regard to sinks, hobs and the appliances used. The electrician plans enough sockets to reduce reliance on extension leads."},
  {name:"Boiler and heating", text:"Boilers, immersion heaters and electric heating need appropriate isolation. Heating controls may involve several linked cables, which the electrician identifies during testing."}
 ],
 steps:[
  ["Gather appliance specifications","The electrician collects the ratings and installation instructions for the actual appliances, especially induction hobs, ovens and heaters."],
  ["Design the circuits","They decide which appliances need dedicated circuits and calculate cable sizes, taking account of cable length, insulation and grouping with other cables."],
  ["Coordinate with kitchen fitting","First-fix wiring happens before units are installed. The electrician and kitchen fitter agree positions so cables will not be damaged by later fixings."],
  ["Isolate and connect","The electrician safely isolates the circuits, installs the protective devices and connects appliances using the manufacturer's specified means of connection."],
  ["Test and commission","Each circuit is tested, and appliances are checked for correct operation. The electrician labels any new circuits and issues the relevant certificate."]
 ],
 details:[
  {title:"Changing from gas to electric cooking", text:"Switching to an induction hob or electric oven can add a substantial load. Ask for an electrical assessment before buying appliances, because a new circuit or changes to the supply may be required."},
  {title:"Accessible isolation", text:"An appliance hidden behind kitchen units still needs a means of isolation that can be reached safely. The electrician plans this before the units are fitted."},
  {title:"Underfloor and storage heating", text:"Electric underfloor heating requires compatibility checks with the floor covering and controls. The electrician tests the heating element before, during and after the floor is laid."}
 ],
 facts:[["kW","Appliance power"],["A","Current drawn"],["mm²","Cable conductor size"]],
 questions:["Does this appliance need a dedicated circuit?","Where will its isolation switch be?","Is my incoming supply adequate for the new appliances?"],
 video:[
  "Kitchens contain several high-power appliances, often supplied by separate circuits.",
  "The electrician uses the appliance specifications to design cables and protective devices.",
  "Each fixed appliance needs a suitable means of isolation for maintenance.",
  "After installation, the electrician tests the circuits and checks that the appliances operate correctly."
 ],
 quiz:{q:"What should an electrician use to design a circuit for a new induction hob?", options:["The colour of the hob","The hob's rating and installation instructions","The number of kitchen cupboards"], answer:1, why:"The appliance rating, manufacturer instructions and installation conditions determine the circuit design."}
},
{
 id:"outdoors", short:"Outdoors and energy", title:"Gardens, EV chargers and home energy", icon:"☀", color:"#ff9f43", tint:"#ffefd9",
 summary:"Explore outdoor supplies, electric vehicle charging, solar panels and batteries.",
 keywords:"outdoor outdoors outside garden shed garage ev charger charging car electric vehicle solar panels photovoltaic pv battery batteries renewable armoured swa pond",
 intro:"Outdoor electrical work must cope with rain, sunlight and mechanical damage. Modern homes may also generate and store electricity, which changes how the whole installation is isolated.",
 parts:[
  {name:"Outdoor socket or light", text:"Outdoor accessories need weather-resistant enclosures suitable for their exposure. RCD protection and the earthing arrangement are especially important outdoors."},
  {name:"Buried cable", text:"Supplies to sheds and garages often use steel wire armoured cable. The electrician chooses the route, depth and mechanical protection and records where the cable runs."},
  {name:"EV charge point", text:"An electric vehicle charger normally has a dedicated circuit. The installer considers load management, residual current protection and protection against faults associated with the earthing system."},
  {name:"Solar panels", text:"Solar panels generate direct current whenever there is light. An inverter converts this to alternating current for the home. Parts of the system can remain live even when the main grid supply is switched off."},
  {name:"Battery storage", text:"A home battery stores electricity for later use. Its installation requires suitable location, isolation, protection and labelling, and the network operator may need to be informed."}
 ],
 steps:[
  ["Assess the site","The electrician checks exposure to weather, existing underground services, earthing and the distance to the equipment."],
  ["Check permissions","They establish whether the work needs building control notification or an application to the distribution network operator. EV chargers and generation equipment often involve the network operator."],
  ["Design the supply","The electrician selects cables, protective devices and isolation arrangements. For larger loads, they assess whether the home's total demand exceeds the available supply."],
  ["Install and protect","Cables and equipment are installed to resist water and damage. Buried routes and wall penetrations are sealed and protected appropriately."],
  ["Test, label and register","The electrician tests the system and labels all sources of supply. They provide certificates and explain shutdown procedures for the homeowner and future electricians."]
 ],
 details:[
  {title:"Garden equipment", text:"Outdoor work in Wales has its own notification categories, including several types of garden and outbuilding supplies. Check the rules for your nation before work starts."},
  {title:"Multiple sources", text:"If your home has solar panels or a battery, make sure every electrician knows about them. Safe isolation must address each source that could energise the circuits."},
  {title:"Specialist installers", text:"Choose an installer with specific competence for EV charging, solar or battery storage, as well as general electrical qualifications."}
 ],
 facts:[["SWA","Steel wire armoured cable"],["EV","Electric vehicle"],["DNO","Distribution network operator"]],
 questions:["Will you notify the distribution network operator?","How is this equipment isolated?","What protection is provided for underground cables?"],
 video:[
  "Outdoor electrical equipment must withstand weather and physical damage.",
  "A supply to a garden building may use armoured cable along a recorded underground route.",
  "Electric vehicle chargers, solar panels and batteries each need a design suited to the home's supply.",
  "Because solar panels and batteries can also supply power, the electrician isolates every source before working."
 ],
 quiz:{q:"Why must an electrician know about solar panels and batteries?", options:["They only affect water pressure","They can be additional sources of electricity","They remove the need for testing"], answer:1, why:"Generation and storage equipment can energise parts of an installation independently of the grid supply."}
},
{
 id:"testing", short:"Testing and certificates", title:"Inspection, testing and certification", icon:"✓", color:"#5c6bc0", tint:"#e5e8fa",
 summary:"Follow the checks an electrician completes and understand your paperwork.",
 keywords:"testing test tests inspection certificate certificates certification eic eicr minor works meiwc c1 c2 c3 fi landlord landlords report isolation isolate safe isolation dead handover",
 intro:"Every new installation or alteration must be inspected and tested before it is put into service. Periodic inspections then check that an existing installation remains safe over time.",
 parts:[
  {name:"Visual inspection", text:"The electrician looks for damaged equipment, correct connections, suitable cable routes, fire sealing, earthing, bonding and proper labels."},
  {name:"Dead tests", text:"With the supply isolated, the electrician tests continuity of protective conductors and ring circuits, insulation resistance and polarity. These tests reveal faults before power is applied."},
  {name:"Live tests", text:"After satisfactory dead tests, the electrician energises the installation and carries out live tests, such as earth fault loop impedance, prospective fault current and RCD operating times."},
  {name:"Certificates", text:"An Electrical Installation Certificate covers a new installation, new circuit or consumer unit replacement. A Minor Electrical Installation Works Certificate covers smaller additions or alterations that do not include a new circuit."},
  {name:"Periodic report", text:"An Electrical Installation Condition Report, or EICR, records the condition of an existing installation. It classifies observations and states whether the installation is satisfactory for continued use."}
 ],
 steps:[
  ["Inspect the installation","The electrician compares the completed work with the design and checks equipment, connections and protective measures that can be seen."],
  ["Perform dead tests","Using calibrated instruments, the electrician verifies conductor continuity, insulation resistance and polarity while the circuits are isolated."],
  ["Perform live and functional tests","Once the dead tests are satisfactory, the electrician restores power under controlled conditions and verifies automatic disconnection, RCD operation and the function of the equipment."],
  ["Record and issue documents","The electrician records test results and gives you the certificate or report. For notifiable work, a separate building regulations certificate may also be issued."],
  ["Arrange future inspections","Keep the documents for future electricians, landlords or buyers. Electrical Safety First recommends periodic inspection at least every 10 years for owner-occupied homes and every 5 years for rented homes."]
 ],
 details:[
  {title:"EICR codes: C1 and C2", text:"C1 means danger is present and there is a risk of injury; immediate action is required. C2 means potentially dangerous, and urgent remedial action is required."},
  {title:"EICR codes: C3 and FI", text:"C3 means improvement is recommended. FI means further investigation is required without delay. C1, C2 or FI generally makes the overall report unsatisfactory."},
  {title:"Rented homes", text:"Landlords have specific legal duties for electrical safety, which differ across the UK. In England, private and social rented homes generally require inspection at least every five years, with reports supplied to tenants."},
  {title:"Safe isolation", text:"Before working, an electrician identifies all sources, isolates the supply, secures the isolation and attaches a warning. They prove a two-pole voltage indicator, confirm the conductors are dead, and prove the indicator again."}
 ],
 facts:[["EIC","New installation work"],["MEIWC","Minor alteration"],["EICR","Existing installation"]],
 questions:["Can I have copies of all certificates and test schedules?","Are there any defects I need to address urgently?","When should the next inspection take place?"],
 video:[
  "Before an electrical installation is used, a qualified electrician inspects and tests it.",
  "Dead tests check continuity, insulation and polarity while the circuits are isolated.",
  "Live tests then confirm that protective devices disconnect faults as intended.",
  "The electrician records the results and gives the householder a certificate or report."
 ],
 quiz:{q:"Which document reports on the condition of an existing installation?", options:["EICR","Energy performance certificate","Appliance receipt"], answer:0, why:"An Electrical Installation Condition Report describes the condition of an existing installation."}
}
];

export const regions = {
 England:{text:"Part P of the Building Regulations applies. Notifiable work includes installing a new circuit, replacing a consumer unit, and additions or alterations in special locations around baths and showers. A registered competent person can self-certify; otherwise, arrange building control approval before work begins.",url:"https://www.gov.uk/government/publications/electrical-safety-approved-document-p",label:"GOV.UK: Approved Document P"},
 Wales:{text:"Wales has its own version of Part P. Its notifiable work includes new circuits and consumer unit replacements, and it also covers additional locations and work, including certain kitchen, bathroom and outdoor installations. Check the Welsh Government guidance or ask your electrician to confirm the requirements.",url:"https://www.gov.wales/building-regulations-electrics",label:"Welsh Government: building regulations for electrics"},
 Scotland:{text:"Scotland uses building standards rather than Part P. Electrical work may form part of a building warrant issued by the local authority. An approved certifier can certify certain work; otherwise the local authority verifier checks compliance. SELECT and other registration bodies list registered electricians.",url:"https://www.gov.scot/policies/building-standards/",label:"Scottish Government: building standards"},
 "Northern Ireland":{text:"Part P does not apply in Northern Ireland. Electrical installations should still be designed, installed and tested to BS 7671, and other building regulations may apply to wider building work. Ask a registered electrician and your local council about the requirements for your project.",url:"https://www.nidirect.gov.uk/articles/building-regulations",label:"nidirect: building regulations"}
};
