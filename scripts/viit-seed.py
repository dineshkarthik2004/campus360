import json
# The coordinates below are normalized markers from the VIIT official campus aerial map.
# They are image positions rather than geographic coordinates.
source="https://vignaniit.edu.in/"
pdf="https://vignaniit.edu.in/AllDocuments/Footer/ScreenReaderAccess-Geotagged.pdf"
def loc(id,name,short,category,x,y,node,description,accessible=False,mapped=True,geo=None):
    return dict(id=id,name=name,short=short,category=category,x=x,y=y,w=100,h=50,node=node,description=description,hours="Confirm with campus staff",accessible=accessible,mapped=mapped,geo=geo,source=source if mapped else pdf,floors=[])
def marker(id,name,short,cat,pct_x,pct_y,node,desc,accessible=False):
    return loc(id,name,short,cat,round(pct_x*10),round(87.5+pct_y*5.25),node,desc,accessible)
locations=[
marker("gate","Main Entrance","Main Entrance","Access",45.6,95.7,"GATE","Campus entrance shown on the institute's aerial map. The Google Maps listing reports a wheelchair-accessible entrance; check the actual approach with staff.",True),
marker("dharithri","Dharithri Block","Dharithri Block","Academic",33.7,50.4,"DHAR","Academic block identified by the institute's official aerial map. Teaching spaces are located here; room numbers and floor assignments require confirmation."),
marker("main","VIIT Main Block","VIIT Main Block","Academic",58,59,"MAIN","Primary academic building identified on the official campus map. Ask the reception or help desk for room-level directions."),
marker("ground","VIIT Ground","VIIT Ground","Facility",33.3,60.6,"GROUND","Open ground identified on the institute's campus map. Event access and ground conditions vary."),
marker("hostel","Ladies Hostel","Ladies Hostel","Facility",50.9,50.1,"HOSTEL","Officially listed residential landmark. Access is restricted to authorized residents and visitors; no private rooms or internal access details are shown."),
marker("solar","Vignan's Solar Park","Solar Park","Facility",66.1,55.5,"SOLAR","Solar installation identified on the official campus map. Observe from permitted public areas; access is subject to campus rules."),
marker("ground2","Ground 2","Ground 2","Facility",68.6,74.8,"G2","Campus ground labelled Ground 2 by the institute. Confirm pedestrian access and event schedules."),
marker("ground3","Ground 3","Ground 3","Facility",79.5,63,"G3","Campus ground labelled Ground 3 by the institute. Confirm pedestrian access and event schedules."),
marker("ground4","Ground 4","Ground 4","Facility",50.5,82,"G4","Campus ground labelled Ground 4 by the institute. Confirm pedestrian access and event schedules."),
marker("temple","Temple","Temple","Facility",9.5,83,"TEMPLE","Campus temple shown on the official aerial map. Confirm public access on arrival."),
marker("parking","Parking Area","Parking Area","Access",32.5,83,"PARK","Parking landmark identified on the institute's map. Confirm visitor parking and step-free spaces on arrival."),
marker("labs","Mechanical & Civil Laboratories","Mechanical / Civil Labs","Laboratory",16.5,60,"LAB","Teaching laboratories identified on the college's official aerial map. Entry to laboratories may require authorization."),
loc("admin","Administrative Office","Administration","Office",580,397,"MAIN","The institute's geotagged accessibility report documents human assistance at the administrative block. The photo GPS point is provided for outdoor map reference, not exact indoor positioning.",True,False,[17.710067,83.16597]),
loc("library","Central Library","Central Library","Library",580,397,"MAIN","The institute's accessibility report documents reader assistance and wheelchair-accessible library seating. The geotagged photograph identifies the vicinity; floor and room details need confirmation.",True,False,[17.71033,83.165941]),
loc("computer-lab","Computer Laboratory","Computer Lab","Laboratory",580,397,"MAIN","The institute's accessibility report documents an accessible computer workstation. Location is the report's photo geotag; exact lab and floor are not verified.",True,False,[17.710325,83.166082]),
loc("washroom","Accessible Washrooms","Accessible Washrooms","Amenity",580,397,"MAIN","The institute's report documents specially designed accessible washrooms. The geotag is a photo location, not an exact restroom entrance.",True,False,[17.710002,83.165458]),
loc("cafeteria","Cafeteria Zone","Cafeteria","Amenity",580,397,"MAIN","The college directional signage lists a cafeteria zone. Its precise map position and hours require campus confirmation.",False,False),
loc("exam","Examination Section","Exam Section","Office",580,397,"MAIN","The institute's public directional signage identifies the examination section. Confirm its room and floor with the administration.",False,False),
loc("seminar","Seminar Halls","Seminar Halls","Facility",580,397,"MAIN","The institute's public directional signage identifies seminar halls. Confirm hall assignment with campus staff.",False,False),
loc("pg","PG Block","PG Block","Academic",337,352,"DHAR","A PG Block is listed on the institute's campus directional signage. Precise aerial position, floors and classroom numbers remain unverified.",False,False),
loc("firstyear","First-year B.Tech Classrooms","First-year Classrooms","Academic",337,352,"DHAR","First-year B.Tech classrooms are listed on campus directional signage. Ask the help desk for the current section, classroom and floor.",False,False)
]
# An illustrative connection graph between published landmarks, not a surveyed road network.
nodes={"GATE":[456,590],"PARK":[325,523],"TEMPLE":[95,523],"LAB":[165,403],"GROUND":[333,406],"DHAR":[337,352],"G4":[505,518],"MAIN":[580,397],"HOSTEL":[509,350],"SOLAR":[661,379],"G2":[686,480],"G3":[795,418],"WEST":[245,499],"CENTRE":[457,466],"EAST":[676,446]}
edges=[
["GATE","PARK",False,"Entrance to parking"],["GATE","G4",False,"Entrance to Ground 4"],["PARK","WEST",False,"Parking-side connection"],["WEST","TEMPLE",False,"Temple-side connection"],["WEST","LAB",False,"Laboratory-side connection"],["WEST","GROUND",False,"Ground-side connection"],["GROUND","DHAR",False,"Dharithri-side connection"],["GROUND","CENTRE",False,"Central campus connection"],["G4","CENTRE",False,"Ground 4 connection"],["CENTRE","MAIN",False,"Main block connection"],["CENTRE","DHAR",False,"Academic-block connection"],["MAIN","HOSTEL",False,"Hostel vicinity (public approach only)"],["MAIN","EAST",False,"East-side connection"],["EAST","G2",False,"Ground 2 connection"],["EAST","SOLAR",False,"Solar park vicinity"],["EAST","G3",False,"Ground 3 connection"],["G4","G2",False,"Ground-side connection"]]
data={"campusName":"VIIT · Duvvada, Visakhapatnam","locations":locations,"nodes":nodes,"edges":edges,"closedEdges":[],"verifiedStepFreeEdges":[],"announcement":"Real campus landmarks from VIIT's official aerial map. Internal connections are indicative, not surveyed; confirm paths and accessibility on site."}
with open("src/data.json","w") as f:json.dump(data,f,indent=2,ensure_ascii=False)
