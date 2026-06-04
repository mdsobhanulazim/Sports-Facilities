const facilitiesData = [
  {
    "NAME": "Marriott Leisure Club (Bristol City Centre)",
    "FACILITIES": "Health and Fitness Gym,Swimming Pool",
    "ADDRESS": "2 Lower Castle Street, Bristol BS1 3AD",
    "TELEPHONE": "0117 929 4281",
    "EMAIL": "",
    "WEBSITE": "https://www.marriott.co.uk/hotels/hotel-information/fitness-center/brsdt-bristol-marriott-hotel-city-centre/"
  },
  {
    "NAME": "Parson Street Primary School",
    "FACILITIES": "Sports Hall,Swimming Pool",
    "ADDRESS": "Bedminster Road, Bristol BS3 5NR",
    "TELEPHONE": "0117 903 0226",
    "EMAIL": "office@parsonstreet.com",
    "WEBSITE": "http://www.parsonstreet.com/"
  },
  {
    "NAME": "City & County Of Bristol Indoor Bowls Club",
    "FACILITIES": "Indoor Bowls",
    "ADDRESS": "Bristol International Bowls Centre, 198 South Liberty Lane, Bristol BS3 2TY",
    "TELEPHONE": "0117 963 3460",
    "EMAIL": "info@bristolindoorbowls.org.uk",
    "WEBSITE": "http://www.bristolindoorbowls.org.uk"
  },
  {
    "NAME": "Puregym (Bristol Union Gate)",
    "FACILITIES": "Health and Fitness Gym,Studio",
    "ADDRESS": "53 Union Street, Bristol BS1 2DU",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": "https://www.puregym.com/gyms/bristol-union-gate/"
  },
  {
    "NAME": "Marriott Leisure Club (Bristol Royal Hotel)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "College Green, Bristol BS1 5TA",
    "TELEPHONE": "0117 910 5356",
    "EMAIL": "mhrs.brsry.leisure@marriotthotels.com",
    "WEBSITE": "http://www.marriottleisure.co.uk"
  },
  {
    "NAME": "Montpelier High School",
    "FACILITIES": "Health and Fitness Gym,Sports Hall,Studio",
    "ADDRESS": "Cheltenham Road, Bristol BS6 5RD",
    "TELEPHONE": "0117 942 4328",
    "EMAIL": "mhs-info@mhs.e-act.org.uk",
    "WEBSITE": "http://www.colstonsgirls.org/"
  },
  {
    "NAME": "Avanti Gardens School",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "St Matthias Campus,  Oldbury Court Road, Bristol BS16 2JP",
    "TELEPHONE": "0117 965 9150",
    "EMAIL": "avantigardens@avanti.org.uk",
    "WEBSITE": "https://avanti.org.uk/avantigardens/"
  },
  {
    "NAME": "Windmill Hill City Farm",
    "FACILITIES": "Artificial Grass Pitch",
    "ADDRESS": "Windmill Hill City Farm,  Philip Street, Bristol BS3 4EA",
    "TELEPHONE": "0117 963 3252",
    "EMAIL": "info@windmillhillcityfarm.org.uk",
    "WEBSITE": "https://www.windmillhillcityfarm.org.uk/"
  },
  {
    "NAME": "Orchard School",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Sports Hall,Studio",
    "ADDRESS": "Filton Road, Bristol BS7 0XZ",
    "TELEPHONE": "0117 377 2000",
    "EMAIL": "info@orchard.tila.school",
    "WEBSITE": "https://www.orchardschoolbristol.co.uk/"
  },
  {
    "NAME": "Avonmouth Old Boys Rfc",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Barracks Lane, Bristol BS11 9NG",
    "TELEPHONE": "0117 982 9093",
    "EMAIL": "",
    "WEBSITE": "https://www.pitchero.com/clubs/avonmoutholdboys/"
  },
  {
    "NAME": "Nuffield Health (Bristol)",
    "FACILITIES": "Health and Fitness Gym,Studio,Swimming Pool",
    "ADDRESS": "Clifton Pavilion, 83 Queens Road, Bristol BS8 1QS",
    "TELEPHONE": "0117 925 2538",
    "EMAIL": "",
    "WEBSITE": "https://www.nuffieldhealth.com/gyms/bristol"
  },
  {
    "NAME": "Rose Green Sports Leisure",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "65 Gordon Road, Bristol BS5 7DR",
    "TELEPHONE": "0117 951 5569",
    "EMAIL": "info@rosegreencentre.co.uk",
    "WEBSITE": "http://www.rosegreencentre.co.uk"
  },
  {
    "NAME": "Everlast Gyms (Bristol Imperial)",
    "FACILITIES": "Health and Fitness Gym,Studio,Swimming Pool",
    "ADDRESS": "2b,  Wills Way, Bristol BS13 7TJ",
    "TELEPHONE": "0343 909 2763",
    "EMAIL": "Manager.BristolImpFIT@everlastfitnessclub.com",
    "WEBSITE": "https://www.everlastfitnessclubs.com/clubs/bristol-imperial"
  },
  {
    "NAME": "Shine Community Sports Hall",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "Brecon Road, Bristol BS9 4DT",
    "TELEPHONE": "",
    "EMAIL": "communitysportshall@myshine.co.uk",
    "WEBSITE": "https://myshine.co.uk/facility-hire"
  },
  {
    "NAME": "Merchants Academy Sports Centre",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Health and Fitness Gym,Outdoor Tennis Courts,Sports Hall,Studio",
    "ADDRESS": "Gatehouse Avenue, Bristol BS13 9BJ",
    "TELEPHONE": "0739 346 9492",
    "EMAIL": "enquiries@merchantsacademy.org",
    "WEBSITE": "http://www.masportscentre.co.uk/"
  },
  {
    "NAME": "Greville Smyth Park",
    "FACILITIES": "Grass Pitches,Outdoor Tennis Courts",
    "ADDRESS": "Greville Smyth Park,  Ashton Road, Bristol BS3 2EQ",
    "TELEPHONE": "",
    "EMAIL": "sports.lettings@bristol.gov.uk",
    "WEBSITE": "https://www.bristol.gov.uk/museums-parks-sports-culture/football-in-bristol"
  },
  {
    "NAME": "Bannatyne Health Club (Bristol)",
    "FACILITIES": "Health and Fitness Gym,Studio,Swimming Pool",
    "ADDRESS": "80 Redland Road, Bristol BS6 6AG",
    "TELEPHONE": "0117 942 5805",
    "EMAIL": "sales.bristol@bannatyne.co.uk",
    "WEBSITE": "https://www.bannatyne.co.uk/health-club/bristol"
  },
  {
    "NAME": "Puregym (Bristol Brislington)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "Unit 2c,  Bath Road, Bristol BS4 5NG",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": "https://www.puregym.com/gyms/bristol-brislington/"
  },
  {
    "NAME": "Real Fitness Gym",
    "FACILITIES": "Health and Fitness Gym,Studio",
    "ADDRESS": "1-5,  Brislington Hill, Bristol BS4 5BE",
    "TELEPHONE": "07518 896763",
    "EMAIL": "info@realfitnessgym.co.uk",
    "WEBSITE": "https://realfitnessgym.co.uk/"
  },
  {
    "NAME": "Lansdown Park Academy",
    "FACILITIES": "Grass Pitches,Sports Hall",
    "ADDRESS": "Stockwood Lane, Bristol BS14 8SJ",
    "TELEPHONE": "0117 903 8071",
    "EMAIL": "info@lpa.clf.uk",
    "WEBSITE": "https://lansdownparkacademy.clf.uk/content/our-academy/"
  },
  {
    "NAME": "Hengrove Park Leisure Centre",
    "FACILITIES": "Health and Fitness Gym,Sports Hall,Studio,Swimming Pool",
    "ADDRESS": "Hengrove Promenade, Bristol BS14 0DE",
    "TELEPHONE": "01179 370 200",
    "EMAIL": "james.webber@parkwood-leisure.co.uk",
    "WEBSITE": "https://www.leisurecentre.com/hengrove-park-leisure-centre"
  },
  {
    "NAME": "Doubletree By Hilton (Bristol City Centre)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "Redcliffe Way, Bristol BS1 6NJ",
    "TELEPHONE": "0117 926 0041",
    "EMAIL": "enquiries@focusbristol.co.uk",
    "WEBSITE": "http://www.doubletree3.hilton.com/en/hotels/united-kingdom/doubletree-by-hilton-hotel-bristol-city-centre-BRSRWDI/index.html"
  },
  {
    "NAME": "Lockleaze Sports Centre",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches",
    "ADDRESS": "Bonnington Walk, Bristol BS7 9XF",
    "TELEPHONE": "0117 456 8955",
    "EMAIL": "info@lockleazesportscentre.co.uk",
    "WEBSITE": "https://www.lockleazesportscentre.co.uk/"
  },
  {
    "NAME": "Henbury Leisure Centre",
    "FACILITIES": "Health and Fitness Gym,Sports Hall,Studio,Swimming Pool",
    "ADDRESS": "Avonmouth Way, Bristol BS10 7NG",
    "TELEPHONE": "0117 353 2555",
    "EMAIL": "henburyinfo@everyoneactive.com",
    "WEBSITE": "https://www.everyoneactive.com/centre/henbury-leisure-centre/"
  },
  {
    "NAME": "Bristol South Swimming Pool",
    "FACILITIES": "Swimming Pool",
    "ADDRESS": "Dean Lane, Bristol BS3 1BS",
    "TELEPHONE": "0117 903 1618",
    "EMAIL": "bristolsouthinfo@everyoneactive.com",
    "WEBSITE": "https://www.everyoneactive.com/centre/bristol-south-swimming-pool/"
  },
  {
    "NAME": "Fairfield High School (Bristol)",
    "FACILITIES": "Artificial Grass Pitch,Sports Hall",
    "ADDRESS": "Allfoxton Road, Bristol BS7 9NL",
    "TELEPHONE": "0117 952 7100",
    "EMAIL": "fhsoutofhours@fairfield.excalibur.org.uk",
    "WEBSITE": "https://fairfield.excalibur.org.uk/contact/"
  },
  {
    "NAME": "Stoke Lodge Playing Fields",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Stoke Lodge Sports Ground,  Shirehampton Road, Bristol BS9 2BH",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": "https://www.cobhamhall.com/"
  },
  {
    "NAME": "Fonthill Primary Academy",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Ascot Road, Bristol BS10 5SW",
    "TELEPHONE": "0117 3772550",
    "EMAIL": "office@fonthill.tila.school",
    "WEBSITE": "https://www.fonthill.bristol.sch.uk/"
  },
  {
    "NAME": "St George Cricket Ground",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "St George Cricket Ground,  Whiteway Road, Bristol BS5 7RP",
    "TELEPHONE": "0117 983 7707",
    "EMAIL": "jonathanbritton70@gmail.com",
    "WEBSITE": "https://stgeorgevalley.play-cricket.com/Aboutus"
  },
  {
    "NAME": "Fishponds Church Of England Academy",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Fishponds Road, Bristol BS16 3UH",
    "TELEPHONE": "0117 903 0491",
    "EMAIL": "fishpondsceacademy@dbat.org.uk",
    "WEBSITE": "http://www.fishpondschurchacademy.bristol.sch.uk"
  },
  {
    "NAME": "Easton Ce Academy",
    "FACILITIES": "Artificial Grass Pitch",
    "ADDRESS": "Beaufort Street, Bristol BS5 0SQ",
    "TELEPHONE": "0117 377 3070",
    "EMAIL": "school.easton@dbat.org.uk",
    "WEBSITE": "https://ecea.org.uk/"
  },
  {
    "NAME": "Luxe Fitness (Bristol Bedminster)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "St Peters Court,  Bedminster Parade, Bristol BS3 4AQ",
    "TELEPHONE": "0117 214 1580",
    "EMAIL": "",
    "WEBSITE": "https://luxe-fitness.com/clubs/6376020389921f830c9147e1"
  },
  {
    "NAME": "Dundridge Recreation Ground",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Dundridge Lane, Bristol BS5 8SW",
    "TELEPHONE": "",
    "EMAIL": "sports.lettings@bristol.gov.uk",
    "WEBSITE": "https://www.bristol.gov.uk/museums-parks-sports-culture/football-in-bristol"
  },
  {
    "NAME": "Golden Hill Sports",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Wimbledon Road, Bristol BS6 7YA",
    "TELEPHONE": "01275 474485",
    "EMAIL": "hello@goldenhillsports.com",
    "WEBSITE": "https://www.goldenhillsports.com/"
  },
  {
    "NAME": "The Gym Group (Bristol Avonmeads)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "Unit 2a,  Avonmeads Retail Park, Bristol BS2 0SP",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": "https://www.thegymgroup.com/find-a-gym/bristol-avonmeads/"
  },
  {
    "NAME": "St George Park Tennis Courts",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "Lyndale Road, Bristol BS5 7AA",
    "TELEPHONE": "0117 286250",
    "EMAIL": "info@wesport.org.uk",
    "WEBSITE": "https://www.wesport.org.uk/getting-active/bristol-parks-tennis/"
  },
  {
    "NAME": "Briarwood School",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "Briar Way, Bristol BS16 4EA",
    "TELEPHONE": "0117 353 2651",
    "EMAIL": "briarwood@bristol-schools.uk",
    "WEBSITE": "http://www.briarwood.bristol.sch.uk/"
  },
  {
    "NAME": "Clifton College Sports Centre",
    "FACILITIES": "Grass Pitches,Health and Fitness Gym,Outdoor Tennis Courts,Sports Hall,Swimming Pool",
    "ADDRESS": "Guthrie Road, Bristol BS8 3EZ",
    "TELEPHONE": "0117 315 7678",
    "EMAIL": "ccsl@cliftoncollege.com",
    "WEBSITE": "http://www.ccsl-cliftoncollege.com"
  },
  {
    "NAME": "Begbrook Green Park",
    "FACILITIES": "Artificial Grass Pitch",
    "ADDRESS": "Blenman Close, Bristol BS16 1JH",
    "TELEPHONE": "0117 922 2789",
    "EMAIL": "sports.lettings@bristol.gov.uk",
    "WEBSITE": "https://www.bristol.gov.uk/museums-parks-sports-culture/parks-and-open-spaces"
  },
  {
    "NAME": "Horfield Leisure Centre",
    "FACILITIES": "Artificial Grass Pitch,Health and Fitness Gym,Sports Hall,Squash Courts,Studio,Swimming Pool",
    "ADDRESS": "Dorian Road, Bristol BS7 0XW",
    "TELEPHONE": "0117 903 1643",
    "EMAIL": "horfieldinfo@everyoneactive.com",
    "WEBSITE": "http://www.everyoneactive.com"
  },
  {
    "NAME": "Bristol Cathedral Choir School",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "College Square, Bristol BS1 5TS",
    "TELEPHONE": "0117 353 5000",
    "EMAIL": "info@bristolcathedral.org.uk",
    "WEBSITE": "https://bccs.bristol.sch.uk/"
  },
  {
    "NAME": "Fairfield High School (Muller Road Recreation Ground)",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Muller Road, Bristol BS7 9RQ",
    "TELEPHONE": "0117 952 7100",
    "EMAIL": "enquiries@fairfield.excalibur.org.uk",
    "WEBSITE": "https://fairfield.excalibur.org.uk/"
  },
  {
    "NAME": "Whitehall Rugby Fc",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Foundry Lane, Bristol BS5 7UE",
    "TELEPHONE": "0117 965 9636",
    "EMAIL": "enquiries@whitehallrfc.org",
    "WEBSITE": "http://www.whitehallrfc.org"
  },
  {
    "NAME": "Puregym (Bristol Eastgate)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "Eastgate Centre,  Eastgate Road, Bristol BS5 6XX",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": "https://www.puregym.com/gyms/bristol-eastgate/"
  },
  {
    "NAME": "Imperial Sports Ground (South Bristol)",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Health and Fitness Gym,Squash Courts,Studio",
    "ADDRESS": "West Town Lane, Bristol BS14 9EA",
    "TELEPHONE": "0117 903 8681",
    "EMAIL": "reception@imperialsportsground.co.uk",
    "WEBSITE": "https://imperialsportsground.co.uk/"
  },
  {
    "NAME": "Redland Green School",
    "FACILITIES": "Artificial Grass Pitch,Outdoor Tennis Courts,Sports Hall,Studio",
    "ADDRESS": "Redland Court Road, Bristol BS6 7EH",
    "TELEPHONE": "0117 353 3200",
    "EMAIL": "Info@redlandgreen.bristol.sch.uk",
    "WEBSITE": "http://www.redlandgreen.bristol.sch.uk"
  },
  {
    "NAME": "Knowle Cricket Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Broad Walk, Bristol BS4 2QU",
    "TELEPHONE": "0117 3309490",
    "EMAIL": "",
    "WEBSITE": "https://www.knowle-cricketclub.co.uk"
  },
  {
    "NAME": "Penpole Lane Recreation Ground",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Penpole Lane, Bristol BS11 0EA",
    "TELEPHONE": "0117 982 0860",
    "EMAIL": "",
    "WEBSITE": "https://twyfordhouse.play-cricket.com/home"
  },
  {
    "NAME": "Cotham Park Tennis Club",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "80 Redland Road, Bristol BS6 6AG",
    "TELEPHONE": "07811 438624",
    "EMAIL": "",
    "WEBSITE": "http://cothamtennis.net/"
  },
  {
    "NAME": "Westbury On Trym Village Hall",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "Eastfield Road, Bristol BS9 4AG",
    "TELEPHONE": "0117 962 3399",
    "EMAIL": "enquiries@wotvillagehall.org",
    "WEBSITE": "https://wotvillagehall.org/"
  },
  {
    "NAME": "Blaise High School",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches",
    "ADDRESS": "Station Road, Bristol BS10 7QH",
    "TELEPHONE": "0117 903 0138",
    "EMAIL": "info@blaisehighschool.co.uk",
    "WEBSITE": "https://www.blaisehighschool.co.uk/contact-blaise/school-contact-details"
  },
  {
    "NAME": "Victoria Park (Bristol)",
    "FACILITIES": "Grass Pitches,Outdoor Tennis Courts",
    "ADDRESS": "Somerset Terrace, Bristol BS3 4LL",
    "TELEPHONE": "00000000000",
    "EMAIL": "",
    "WEBSITE": "https://www.bristol.gov.uk/residents/museums-parks-sports-and-culture/parks-and-open-spaces/parks-and-estates/victoria-park"
  },
  {
    "NAME": "Blaise Primary School",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Clavell Road, Bristol BS10 7EJ",
    "TELEPHONE": "0117 377 2424",
    "EMAIL": "school@blaiseprimaryandnursery.co.uk",
    "WEBSITE": "https://www.blaise.bristol.sch.uk/Contact-Us/"
  },
  {
    "NAME": "Clifton High School",
    "FACILITIES": "Sports Hall,Swimming Pool",
    "ADDRESS": "College Road, Bristol BS8 3JD",
    "TELEPHONE": "0117 973 0201",
    "EMAIL": "schooloffice@cliftonhigh.co.uk",
    "WEBSITE": "https://www.cliftonhigh.co.uk/"
  },
  {
    "NAME": "Port Of Bristol Sports And Community Hub",
    "FACILITIES": "Grass Pitches,Sports Hall",
    "ADDRESS": "Nibley Road, Bristol BS11 9XW",
    "TELEPHONE": "0117 982 3927",
    "EMAIL": "info@portofbristolhub.co.uk",
    "WEBSITE": "https://portofbristolhub.co.uk/"
  },
  {
    "NAME": "Jubilee Swimming Pool (Bristol)",
    "FACILITIES": "Health and Fitness Gym,Swimming Pool",
    "ADDRESS": "Jubilee Road, Bristol BS4 2LP",
    "TELEPHONE": "0117 3048180",
    "EMAIL": "jubilee.pool@parkwood-communityleisure.co.uk",
    "WEBSITE": "http://www.leisurecentre.com/jubilee-swimming-pool"
  },
  {
    "NAME": "Kings Lawn Tennis Club",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "Maplemeade, Bristol BS7 8JG",
    "TELEPHONE": "0117 329 3930",
    "EMAIL": "info@kingstennis.co.uk",
    "WEBSITE": "https://clubspark.lta.org.uk/KingsLawnTennisClub/"
  },
  {
    "NAME": "Bishop Road School Playing Field",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Bishop Road, Bristol BS7 8LX",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": "https://www.buccaneersfc.co.uk/bishop-road-school"
  },
  {
    "NAME": "Shirehampton Park Golf Club Ltd",
    "FACILITIES": "Golf",
    "ADDRESS": "Park Hill, Bristol BS11 0UL",
    "TELEPHONE": "0117 982 2083",
    "EMAIL": "info@shirehamptonparkgolfclub.co.uk",
    "WEBSITE": "http://www.shirehamptonparkgolfclub.co.uk"
  },
  {
    "NAME": "Drg Frenchay Afc Sports Ground",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Frenchay Park Road, Bristol BS16 1LG",
    "TELEPHONE": "0795 413 2819 ",
    "EMAIL": "stan.higgins@blueyonder.co.uk",
    "WEBSITE": "https://www.pitchero.com/clubs/drgfrenchayafc2/"
  },
  {
    "NAME": "Southmead Youth Centre",
    "FACILITIES": "Health and Fitness Gym,Sports Hall",
    "ADDRESS": "Southmead Youth Centre,  Greystoke Avenue, Bristol BS10 6AS",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": "https://southmead.org/children-and-young-people-home"
  },
  {
    "NAME": "Headley Park Primary School",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Headley Lane, Bristol BS13 7QB",
    "TELEPHONE": "0117 903 1511",
    "EMAIL": "office@headleypark.bristol.sch.uk",
    "WEBSITE": "http://www.headleypark.bristol.sch.uk"
  },
  {
    "NAME": "St Brendans Sixth Form College",
    "FACILITIES": "Artificial Grass Pitch,Health and Fitness Gym,Outdoor Tennis Courts,Sports Hall,Studio",
    "ADDRESS": "St Brendans College,  Broomhill Road, Bristol BS4 5RG",
    "TELEPHONE": "0117 977 7766",
    "EMAIL": "facilities@stbrn.ac.uk",
    "WEBSITE": "https://www.stbrn.ac.uk/why/amazing-facilities/sports-facilities/"
  },
  {
    "NAME": "St Bernadettes Old Boys Rugby Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Fulford Road, Bristol BS13 9PB",
    "TELEPHONE": "01275 891500",
    "EMAIL": "",
    "WEBSITE": "https://www.pitchero.com/clubs/stbernadettesoldboys/contact"
  },
  {
    "NAME": "Jd Gyms (Bristol)",
    "FACILITIES": "Health and Fitness Gym,Studio",
    "ADDRESS": "Channons Hill Retail Park,  Channons Hill, Bristol BS16 2EA",
    "TELEPHONE": "01173 701860",
    "EMAIL": "BRISTOL@JDGYMS.CO.UK",
    "WEBSITE": "https://www.jdgyms.co.uk/gym/bristol/"
  },
  {
    "NAME": "Brislington Cricket Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Ironmould Lane, Bristol BS4 5SA",
    "TELEPHONE": "01179 778531",
    "EMAIL": "",
    "WEBSITE": "https://brislington.play-cricket.com/"
  },
  {
    "NAME": "The Downs",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Downleaze, Bristol BS9 1NA",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": "https://www.bristol.gov.uk/museums-parks-sports-culture/the-downs"
  },
  {
    "NAME": "Broad Plain Rfc",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "St. Johns Lane, Bristol BS3 5AZ",
    "TELEPHONE": "0117 966 5050",
    "EMAIL": "Treasurerbprfc@gmail.com",
    "WEBSITE": "https://www.pitchero.com/clubs/broadplainrfc"
  },
  {
    "NAME": "Bristol City Fc (Ashton Gate Stadium)",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Ashton Road, Bristol BS3 2EJ",
    "TELEPHONE": "0117 963 0600 ",
    "EMAIL": "",
    "WEBSITE": "https://www.bcfc.co.uk/mens-matchdays-at-ashton-gate/stadium/"
  },
  {
    "NAME": "Frome Vale Academy",
    "FACILITIES": "Grass Pitches,Sports Hall",
    "ADDRESS": "Frenchay Road, Bristol BS16 2QS",
    "TELEPHONE": "0117 3532 902",
    "EMAIL": "info@fva.clf.uk",
    "WEBSITE": "http://www.fromevaleacademy.org.uk/"
  },
  {
    "NAME": "Cotham School",
    "FACILITIES": "Artificial Grass Pitch,Outdoor Tennis Courts,Sports Hall,Studio",
    "ADDRESS": "Cotham Lawn Road, Bristol BS6 6DT",
    "TELEPHONE": "0117 919 8000",
    "EMAIL": "info@cotham.bristol.sch.uk",
    "WEBSITE": "http://www.cotham.bristol.sch.uk"
  },
  {
    "NAME": "Snap Fitness (Bristol Clifton)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "Clifton Down Centre,  Whiteladies Road, Bristol BS8 2PH",
    "TELEPHONE": "01179735060",
    "EMAIL": "bristolclifton@snapfitness.co.uk",
    "WEBSITE": "https://www.snapfitness.com/uk/gyms/bristol-clifton/"
  },
  {
    "NAME": "Crescent Lawn Tennis Club",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "Kensington Park Road, Bristol BS4 3JB",
    "TELEPHONE": "",
    "EMAIL": "info@crescentltc.org.uk",
    "WEBSITE": "https://clubspark.lta.org.uk/CrescentTennisClub"
  },
  {
    "NAME": "Highridge United Football Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Lakemead Grove, Bristol BS13 8EA",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": ""
  },
  {
    "NAME": "St Ursulas E-Act Academy",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Brecon Road, Bristol BS9 4DT",
    "TELEPHONE": "0117 962 2616",
    "EMAIL": "ReceptionURS@E-ACT.org.uk",
    "WEBSITE": "https://stursulasacademy.e-act.org.uk/"
  },
  {
    "NAME": "Filton Avenue Primary School",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Filton Avenue Primary School,  Lockleaze Road, Bristol BS7 9RP",
    "TELEPHONE": "0117 903 0302",
    "EMAIL": "info@filtonavenue.com",
    "WEBSITE": "http://www.filtonavenue.com"
  },
  {
    "NAME": "Hillfields Park",
    "FACILITIES": "Cycling,Grass Pitches",
    "ADDRESS": "Thicket Avenue, Bristol BS16 4EH",
    "TELEPHONE": "",
    "EMAIL": "hillfieldspark@gmail.com",
    "WEBSITE": ""
  },
  {
    "NAME": "Redland Green School (Kellaway Avenue Sports Ground)",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Kellaway Avenue, Bristol BS6 7YQ",
    "TELEPHONE": "0117 353 3200",
    "EMAIL": "info@redlandgreen.bristol.sch.uk",
    "WEBSITE": "http://www.redlandgreen.bristol.sch.uk"
  },
  {
    "NAME": "St Bonaventure's Catholic Primary School",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Egerton Road, Bristol BS7 8HP",
    "TELEPHONE": "0117 353 2830",
    "EMAIL": "school@stbo.newmancatholictrust.com",
    "WEBSITE": "http://www.st-bonaventures.bristol.sch.uk"
  },
  {
    "NAME": "Horfield Church Of England Primary School",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Bishop Manor Road, Bristol BS10 5BD",
    "TELEPHONE": "0117 9030041",
    "EMAIL": "office@horfieldce.org.uk",
    "WEBSITE": "http://www.horfieldceprimaryschool.org/"
  },
  {
    "NAME": "Snap Fitness (Bristol Ashton Gate)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "Snap Fitness 24/7,  Winterstoke Road, Bristol BS3 2NS",
    "TELEPHONE": "01179535657",
    "EMAIL": "ashtongate@snapfitness.co.uk",
    "WEBSITE": "https://www.snapfitness.com/uk/gyms/bristol-ashton-gate/"
  },
  {
    "NAME": "Henleaze Lawn Tennis Club",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "Off Springfield Grove, Bristol BS6 7XH",
    "TELEPHONE": "",
    "EMAIL": "henleazeltc@gmail.com",
    "WEBSITE": "https://clubspark.lta.org.uk/HenleazeLawnTennisClub/"
  },
  {
    "NAME": "Dorian Road",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Sports Ground,  Dorian Road, Bristol BS7 0XW",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": "https://www.bristol.gov.uk/residents/museumsparks- sports-and-culture/sports-and-fitness/football"
  },
  {
    "NAME": "Redmaids High School (Senior Campus)",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Outdoor Tennis Courts,Sports Hall,Studio",
    "ADDRESS": "Westbury Road, Bristol BS9 3AW",
    "TELEPHONE": "0117 962 2641",
    "EMAIL": "c_maggs@redmaidshigh.co.uk",
    "WEBSITE": "http://www.redmaidshigh.co.uk/"
  },
  {
    "NAME": "Henbury Fc",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Lorain Walk, Bristol BS10 7AS",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": "https://hrfc.uk/"
  },
  {
    "NAME": "Redcatch Park",
    "FACILITIES": "Grass Pitches,Outdoor Tennis Courts",
    "ADDRESS": "Redcatch Park,  Broad Walk, Bristol BS4 2EP",
    "TELEPHONE": "",
    "EMAIL": "info@wesport.org.uk",
    "WEBSITE": "https://www.wesport.org.uk/getting-active/bristol-parks-tennis/"
  },
  {
    "NAME": "Oasis Academy Marksbury Road",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "Marksbury Road, Bristol BS3 5JL",
    "TELEPHONE": "0117 312 6500",
    "EMAIL": "info@oasismarksburyroad.org",
    "WEBSITE": "http://www.oasisacademymarksburyroad.org"
  },
  {
    "NAME": "St Nicholas Of Tolentine Catholic Primary School",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Pennywell Road, Bristol BS5 0TJ",
    "TELEPHONE": "0117 377 2260",
    "EMAIL": "school@stnt.newmancatholictrust.com",
    "WEBSITE": "http://www.stnicholas.bristol.sch.uk/"
  },
  {
    "NAME": "Oasis Academy New Oak",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Walsh Avenue, Bristol BS14 9SN",
    "TELEPHONE": "01275 894570",
    "EMAIL": "info@oasisnewoak.org",
    "WEBSITE": "https://www.oasisacademynewoak.org/"
  },
  {
    "NAME": "Workout Bristol",
    "FACILITIES": "Health and Fitness Gym,Squash Courts,Studio",
    "ADDRESS": "Floating Harbour,  Welsh Back, Bristol BS1 4SB",
    "TELEPHONE": "0117 925 5566",
    "EMAIL": "info@workoutharbourside.co.uk",
    "WEBSITE": "https://www.workoutbristol.co.uk/"
  },
  {
    "NAME": "Pen Park Sports Ground",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches",
    "ADDRESS": "Pen Park Sports Pavilion,  Jarratts Road, Bristol BS10 6WF",
    "TELEPHONE": "0117 950 8362",
    "EMAIL": "secretary@southmeadcs.co.uk",
    "WEBSITE": "https://www.bristol.gov.uk/residents/museums-parks-sports-and-culture/sports-and-fitness/swimming-pools-leisure-centres-and-sports-facilities/pen-park-sports-ground"
  },
  {
    "NAME": "Ridgway Family Fitness",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "24 Emery Road, Bristol BS4 5PF",
    "TELEPHONE": "0117 239 7806",
    "EMAIL": "gymatbrislington@gmail.com",
    "WEBSITE": "https://ridgwayfamilyfitness.co.uk/"
  },
  {
    "NAME": "Gr Fitness Bristol",
    "FACILITIES": "Health and Fitness Gym,Studio",
    "ADDRESS": "302 Gloucester Road, Bristol BS7 8PD",
    "TELEPHONE": "0117 924 4354",
    "EMAIL": "info@gloucesterroadfitness.com",
    "WEBSITE": "https://gr-fitness.com/contact/"
  },
  {
    "NAME": "Kingsweston School",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "Napier Miles Road, Bristol BS11 0UT",
    "TELEPHONE": "0117 903 0400",
    "EMAIL": "enquiries@kingsweston.bristol.sch.uk",
    "WEBSITE": "http://www.kingsweston.bristol.sch.uk"
  },
  {
    "NAME": "Bristol Fitness Gym",
    "FACILITIES": "Health and Fitness Gym,Studio",
    "ADDRESS": "139-141,  Clouds Hill Road, Bristol BS5 7LH",
    "TELEPHONE": "0117 378 9197",
    "EMAIL": "lisawalker8@outlook.com",
    "WEBSITE": ""
  },
  {
    "NAME": "Knowle Dge Learning Centre",
    "FACILITIES": "Artificial Grass Pitch,Sports Hall",
    "ADDRESS": "Leinster Avenue, Bristol BS4 1NN",
    "TELEPHONE": "0117 353 2011",
    "EMAIL": "school@knowledge.learnmat.uk",
    "WEBSITE": "https://www.knowledgeacademysch.org.uk/"
  },
  {
    "NAME": "South Bristol Sports Centre (Manor Farm)",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Sturminster Road, Bristol BS14 8AA",
    "TELEPHONE": "0117 903 8681",
    "EMAIL": "info@imperialsportsground.co.uk",
    "WEBSITE": "https://imperialsportsground.co.uk/"
  },
  {
    "NAME": "Workout Bristol (Ashton)",
    "FACILITIES": "Health and Fitness Gym,Studio",
    "ADDRESS": "Brewery Court,  North Street, Bristol BS3 1JS",
    "TELEPHONE": "0117 9633 070",
    "EMAIL": "ashton@workoutbristol.co.uk",
    "WEBSITE": "http://www.workoutbristol.co.uk"
  },
  {
    "NAME": "Shine Sports Ground",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches",
    "ADDRESS": "Golden Hill Sports Pavilion,  Lime Trees Road, Bristol BS6 7XW",
    "TELEPHONE": "",
    "EMAIL": "info@myshine.co.uk",
    "WEBSITE": "https://www.myshine.co.uk/school/golden-hill-sports-ground"
  },
  {
    "NAME": "Portway Rugby Development Centre",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Health and Fitness Gym",
    "ADDRESS": "Portway, Bristol BS9 2HS",
    "TELEPHONE": "0117 363 4204",
    "EMAIL": "info@portwayrdc.com",
    "WEBSITE": "https://www.portwayrdc.com"
  },
  {
    "NAME": "Redland Green Club",
    "FACILITIES": "Health and Fitness Gym,Outdoor Tennis Courts,Squash Courts,Studio",
    "ADDRESS": "Redland Green, Bristol BS6 7HF",
    "TELEPHONE": "0117 973 1139",
    "EMAIL": "info@redlandgreen.co.uk",
    "WEBSITE": "https://www.redlandgreen.co.uk/"
  },
  {
    "NAME": "Queen Elizabeth's Hospital School",
    "FACILITIES": "Health and Fitness Gym,Sports Hall,Squash Courts",
    "ADDRESS": "Queen Elizabeth Hospital,  Berkeley Place, Bristol BS8 1JX",
    "TELEPHONE": "0117 930 3040",
    "EMAIL": "office@qehbristol.co.uk",
    "WEBSITE": "https://qehbristol.co.uk/"
  },
  {
    "NAME": "Ashton Park Sports Centre",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Health and Fitness Gym,Outdoor Tennis Courts,Sports Hall,Studio",
    "ADDRESS": "Blackmoors Lane, Bristol BS3 2JL",
    "TELEPHONE": "0117 377 3300",
    "EMAIL": "nathanjessop@ashtonpark.net",
    "WEBSITE": "http://www.ashtonparksports.com"
  },
  {
    "NAME": "Lido Bristol",
    "FACILITIES": "Swimming Pool",
    "ADDRESS": "Oakfield Place, Bristol BS8 2BJ",
    "TELEPHONE": "0117 933 9530",
    "EMAIL": "spa@lidobristol.com",
    "WEBSITE": "http://www.lidobristol.com"
  },
  {
    "NAME": "The Clanage",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "The J W Budd Pavilion,  Clanage Road, Bristol BS3 2JX",
    "TELEPHONE": "",
    "EMAIL": "bedminstercc@gmail.com",
    "WEBSITE": "http://www.bedminstercc.co.uk/"
  },
  {
    "NAME": "Shirehampton Cricket Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Penpole Lane, Bristol BS11 0EA",
    "TELEPHONE": "0117 982 3309",
    "EMAIL": "shirehamptoncc@gmail.com",
    "WEBSITE": "https://www.pitchero.com/clubs/shirehamptoncc"
  },
  {
    "NAME": "Filwood Park Playing Fields",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Creswicke Road, Bristol BS4 1UA",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": ""
  },
  {
    "NAME": "Bristol Cycling Centre",
    "FACILITIES": "Cycling",
    "ADDRESS": "Bamfield, Bristol BS14 0FE",
    "TELEPHONE": "01275 832800",
    "EMAIL": "cyclingcentre@bristol.gov.uk",
    "WEBSITE": "https://betterbybike.info/cycling-centres/bristol-family-cycling-centre/"
  },
  {
    "NAME": "Willmott Park",
    "FACILITIES": "Cycling",
    "ADDRESS": "Fulford Road, Bristol BS13 0AA",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": ""
  },
  {
    "NAME": "Easton Leisure Centre",
    "FACILITIES": "Health and Fitness Gym,Sports Hall,Squash Courts,Studio,Swimming Pool",
    "ADDRESS": "Thrissell Street, Bristol BS5 0SW",
    "TELEPHONE": "0117 955 8840",
    "EMAIL": "eastoninfo@everyoneactive.com",
    "WEBSITE": "https://www.everyoneactive.com/centre/easton-leisure-centre/"
  },
  {
    "NAME": "St Martins Church Hall",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "St. Martins Road, Bristol BS4 2NG",
    "TELEPHONE": "0117 977 6275",
    "EMAIL": "",
    "WEBSITE": "https://www.achurchnearyou.com/church/11696/about-us/"
  },
  {
    "NAME": "Brunel Way Pump Track",
    "FACILITIES": "Cycling",
    "ADDRESS": "Brunel Way , Bristol BS1 9XQ",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": ""
  },
  {
    "NAME": "Bristol Free School",
    "FACILITIES": "Sports Hall,Studio",
    "ADDRESS": "20 Charlton Road, Bristol BS10 6NG",
    "TELEPHONE": "0117 959 7200",
    "EMAIL": "admin@bristolfreeschool.org.uk",
    "WEBSITE": "http://www.bristolfreeschool.org.uk"
  },
  {
    "NAME": "Bristol Brunel Academy",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Health and Fitness Gym,Outdoor Tennis Courts,Sports Hall,Studio",
    "ADDRESS": "Speedwell Road, Bristol BS15 1NU",
    "TELEPHONE": "0845 6430717",
    "EMAIL": "info@almsport.co.uk",
    "WEBSITE": "http://www.almsport.co.uk"
  },
  {
    "NAME": "St Mary Redcliffe And Temple School Playing Fields",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Stockwood Road, Bristol BS4 5LU",
    "TELEPHONE": "0117 9828553",
    "EMAIL": "smrtlettings@schoolcircle.org",
    "WEBSITE": "https://www.smrt.bristol.sch.uk/contact-us"
  },
  {
    "NAME": "Filton Golf Club",
    "FACILITIES": "Golf",
    "ADDRESS": "Golf Course Lane, Bristol BS34 7QS",
    "TELEPHONE": "0117 969 6968",
    "EMAIL": "admin@filtongolfclub.co.uk",
    "WEBSITE": "http://www.filtongolfclub.co.uk"
  },
  {
    "NAME": "Brislington Football Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Ironmould Lane, Bristol BS4 4TZ",
    "TELEPHONE": "0117 977 4030",
    "EMAIL": "jack@brislingtonfc.com",
    "WEBSITE": "https://brislingtonfc.net/"
  },
  {
    "NAME": "Bishopston Cricket Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Westbury On Trym Cricket Club,  Passage Road, Bristol BS10 6TN",
    "TELEPHONE": "07876 390916",
    "EMAIL": "philolly@talktalk.net",
    "WEBSITE": "http://www.bishopston.play-cricket.com"
  },
  {
    "NAME": "Badminton School",
    "FACILITIES": "Artificial Grass Pitch,Health and Fitness Gym,Sports Hall,Swimming Pool",
    "ADDRESS": "Westbury Road, Bristol BS9 3BA",
    "TELEPHONE": "0117 905 5200",
    "EMAIL": "schooloffice@badmintonschool.co.uk",
    "WEBSITE": "http://www.badmintonschool.co.uk"
  },
  {
    "NAME": "Begbrook Primary Academy",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Begbrook Drive, Bristol BS16 1HG",
    "TELEPHONE": "0117 903 0386",
    "EMAIL": "info@bpa.clf.uk",
    "WEBSITE": "https://begbrookprimaryacademy.clf.uk/"
  },
  {
    "NAME": "Bristol Central Tennis Club",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "Derby Road, Bristol BS7 9AQ",
    "TELEPHONE": "0117 942 9669",
    "EMAIL": "membership@bctc.org.uk",
    "WEBSITE": "http://www.bctc.org.uk"
  },
  {
    "NAME": "Avonmouth Football Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "King George V Recreation Ground,  Avonmouth Road, Bristol BS11 9ND",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": "https://www.avonmouthfc.com/teams/First-Team"
  },
  {
    "NAME": "Bedminster Down School Playing Fields",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Highridge Walk, Bristol BS13 8BA",
    "TELEPHONE": "0117 3532800",
    "EMAIL": "office@bedminsterdown.com",
    "WEBSITE": "http://www.bedminsterdown.com"
  },
  {
    "NAME": "Whitehall Sports Ground",
    "FACILITIES": "Athletics,Grass Pitches",
    "ADDRESS": "Johnsons Road, Bristol BS5 9AT",
    "TELEPHONE": "01179542819",
    "EMAIL": "donna.stark@clf.uk",
    "WEBSITE": "http://www.cityacademysports.co.uk/"
  },
  {
    "NAME": "St Anne's Park",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Newbridge Road, Bristol BS4 4FB",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": ""
  },
  {
    "NAME": "Netham Park",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Sports And Community Pavilion,  Avonvale Road, Bristol BS5 9RN",
    "TELEPHONE": "",
    "EMAIL": "sports.lettings@bristol.gov.uk",
    "WEBSITE": "https://www.bristol.gov.uk/museums-parks-sports-culture/football-in-bristol"
  },
  {
    "NAME": "St Bernadettes Old Boys Rfc",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches",
    "ADDRESS": "St Bernadettes Rfc,  Fulford Rd , Bristol BS13 9BP",
    "TELEPHONE": "01275891500",
    "EMAIL": "",
    "WEBSITE": "https://somersetrugby.com/clubs/member-clubs/st-bernadettes-old-boys-rfc/"
  },
  {
    "NAME": "Henbury Golf Club",
    "FACILITIES": "Golf",
    "ADDRESS": "Henbury Road, Bristol BS10 7QB",
    "TELEPHONE": "0117 950 0044",
    "EMAIL": "gm@henburygolfclub.co.uk",
    "WEBSITE": "http://www.henburygolfclub.co.uk"
  },
  {
    "NAME": "Luxe Fitness (Bristol City Centre)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "Beacon Tower,  Colston Avenue, Bristol BS1 4UB",
    "TELEPHONE": "0117 214 1580",
    "EMAIL": "",
    "WEBSITE": "https://luxe-fitness.com/clubs/644b5ed4a17a80265760d4e0"
  },
  {
    "NAME": "Hannah More Primary School",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "New Kingsley Road, Bristol BS2 0LT",
    "TELEPHONE": "0117 903 9936",
    "EMAIL": "hannahmorep@bristol-schools.uk",
    "WEBSITE": "https://www.hannahmore.org.uk/"
  },
  {
    "NAME": "Bedminster Down School",
    "FACILITIES": "Grass Pitches,Outdoor Tennis Courts,Sports Hall",
    "ADDRESS": "Donald Road, Bristol BS13 7DQ",
    "TELEPHONE": "0117 3532800",
    "EMAIL": "office@bedminsterdown.org.uk",
    "WEBSITE": "https://bedminsterdown.org.uk/"
  },
  {
    "NAME": "Trojan Fitness Bristol",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "204 South Liberty Lane, Bristol BS3 2TY",
    "TELEPHONE": "0117 966 1683",
    "EMAIL": "gym@trojanfitness.co.uk",
    "WEBSITE": "http://www.torjanfitness.co.uk"
  },
  {
    "NAME": "Wellington Hill Playing Field",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Playing Field,  Wellington Hill, Bristol BS7 8SS",
    "TELEPHONE": "0117 922 3231",
    "EMAIL": "sports.lettings@bristol.gov.uk",
    "WEBSITE": "https://www.bristol.gov.uk/museums-parks-sports-culture/parks-pitch-update"
  },
  {
    "NAME": "Knowle Lawn Tennis Club",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "Wells Road, Bristol BS4 2QN",
    "TELEPHONE": "",
    "EMAIL": "general.sec@knowlelawntennis.net",
    "WEBSITE": "https://knowlelawntennis.net/"
  },
  {
    "NAME": "St Pauls Community Sports Academy",
    "FACILITIES": "Artificial Grass Pitch,Health and Fitness Gym,Sports Hall,Studio",
    "ADDRESS": "Newfoundland Road, Bristol BS2 9NH",
    "TELEPHONE": "0117 377 3405",
    "EMAIL": "stpaulsinfo@everyoneactive.com",
    "WEBSITE": "https://www.everyoneactive.com/centre/st-pauls-community-sports-academy/"
  },
  {
    "NAME": "Bristol Harlequins Rfc",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Valhalla,  Broomhill Road, Bristol BS4 5RG",
    "TELEPHONE": "0117 972 1650",
    "EMAIL": "info@bristolharlequins.com",
    "WEBSITE": "http://bristolharlequinsrfc.rfu.club/"
  },
  {
    "NAME": "Ilminster Avenue E-Act Academy",
    "FACILITIES": "Grass Pitches,Sports Hall",
    "ADDRESS": "Ilminster Avenue, Bristol BS4 1BX",
    "TELEPHONE": "0117 903 0261",
    "EMAIL": "receptionILM@e-act.org.uk",
    "WEBSITE": "https://ilminsteravenueacademy.e-act.org.uk/"
  },
  {
    "NAME": "Ardagh Bowling And Sports Club",
    "FACILITIES": "Indoor Bowls,Outdoor Tennis Courts",
    "ADDRESS": "Ardagh Pavilion,  Kellaway Avenue, Bristol BS6 7YL",
    "TELEPHONE": "01179790571",
    "EMAIL": "ardaghbowlingandsportsclub@outlook.com",
    "WEBSITE": "https://ardaghbowlingandsportsclub.weebly.com/"
  },
  {
    "NAME": "Coombe Dingle Sports Complex",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Indoor Tennis Centre,Outdoor Tennis Courts",
    "ADDRESS": "Sports Ground,  Coombe Lane, Bristol BS9 2BJ",
    "TELEPHONE": "0117 962 6718",
    "EMAIL": "",
    "WEBSITE": "http://www.bristol.ac.uk/sport/facilities/coombe"
  },
  {
    "NAME": "Harry Crook Youth Activity Centre",
    "FACILITIES": "Grass Pitches,Sports Hall",
    "ADDRESS": "Moorlands Road, Bristol BS16 3LF",
    "TELEPHONE": "0117 965 6948",
    "EMAIL": "harrycrookcentre@gmail.com",
    "WEBSITE": ""
  },
  {
    "NAME": "St Mary Redcliffe And Temple School",
    "FACILITIES": "Artificial Grass Pitch,Sports Hall,Studio,Swimming Pool",
    "ADDRESS": "Somerset Square, Bristol BS1 6RT",
    "TELEPHONE": "01173772100",
    "EMAIL": "enquiries@smrt.bristol.sch.uk",
    "WEBSITE": "https://www.smrt.bristol.sch.uk/"
  },
  {
    "NAME": "Bristol Rovers Fc (The Memorial Stadium)",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "The Memorial Stadium,  Filton Avenue, Bristol BS7 0BF",
    "TELEPHONE": "0117 909 6648",
    "EMAIL": "Enquiries@bristolrovers.co.uk",
    "WEBSITE": "https://www.bristolrovers.co.uk/"
  },
  {
    "NAME": "The Gym Group (Bristol City Centre)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "Unit Ls4a & Ls4b,  Quakers Friars, Bristol BS1 3BU",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": "https://www.thegymgroup.com/find-a-gym/bristol/"
  },
  {
    "NAME": "Brentry Primary School",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Brentry Lane, Bristol BS10 6RG",
    "TELEPHONE": "0117 3532261",
    "EMAIL": "brentry.p@bristol-schools.uk",
    "WEBSITE": "http://www.brentryprimaryschool.org.uk/"
  },
  {
    "NAME": "Oldbury Court Estate",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Warneford Road, Bristol BS16 2FW",
    "TELEPHONE": "",
    "EMAIL": "Sports.lettings@bristol.gov.uk",
    "WEBSITE": "https://www.bristol.gov.uk/museums-parks-sports-culture/football-in-bristol"
  },
  {
    "NAME": "Oasis Academy Bank Leaze",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Corbet Close, Bristol BS11 0SN",
    "TELEPHONE": "01275 894 580",
    "EMAIL": "info@oasisbankleaze.org",
    "WEBSITE": "https://www.oasisacademybankleaze.org/"
  },
  {
    "NAME": "Stockwood Bike Park",
    "FACILITIES": "Cycling",
    "ADDRESS": "Whittock Road, Bristol BS14 8DD",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": ""
  },
  {
    "NAME": "May Park Primary School",
    "FACILITIES": "Artificial Grass Pitch",
    "ADDRESS": "Coombe Road, Bristol BS5 6LE",
    "TELEPHONE": "0117 9030075",
    "EMAIL": "enquiries@maypark.excalibur.org.uk",
    "WEBSITE": "https://maypark.excalibur.org.uk/"
  },
  {
    "NAME": "Victory Park (Brislington)",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "School Road, Bristol BS4 4ND",
    "TELEPHONE": "",
    "EMAIL": "info@brislingtonjuniors.co.uk",
    "WEBSITE": "https://www.brislingtonjuniors.co.uk/"
  },
  {
    "NAME": "Westbury Park Tennis Club",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "Russell Grove, Bristol BS6 7UF",
    "TELEPHONE": "",
    "EMAIL": "matthew.john.evans@blueyonder.co.uk",
    "WEBSITE": "https://clubspark.lta.org.uk/WestburyParkTennisClub"
  },
  {
    "NAME": "University Of Bristol (Indoor Sports Centre)",
    "FACILITIES": "Health and Fitness Gym,Sports Hall,Studio",
    "ADDRESS": "Indoor Sports Centre, 3 Tyndall Avenue, Bristol BS8 1TP",
    "TELEPHONE": "0117 331 1102",
    "EMAIL": "",
    "WEBSITE": "http://www.bris.ac.uk/sport"
  },
  {
    "NAME": "Bridge Farm Primary School",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "East Dundry Road, Bristol BS14 0LL",
    "TELEPHONE": "0117 9030420",
    "EMAIL": "enquiries@bridgefarmschool.org.uk",
    "WEBSITE": "https://bridgefarmschool.org.uk/"
  },
  {
    "NAME": "Stapleton Cricket Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Park Road, Bristol BS16 1AY",
    "TELEPHONE": "",
    "EMAIL": "stapletonccsec@gmail.com",
    "WEBSITE": "https://stapleton.play-cricket.com/home"
  },
  {
    "NAME": "Barton Hill Rugby Club",
    "FACILITIES": "Grass Pitches,Health and Fitness Gym",
    "ADDRESS": "Duncombe Lane, Bristol BS15 1NS",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": "https://bartonhillrfc.rfu.club/"
  },
  {
    "NAME": "Puregym (Bristol Harbourside)",
    "FACILITIES": "Health and Fitness Gym,Studio",
    "ADDRESS": "Pure Gym,  Explore Lane, Bristol BS1 5TY",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": "http://www.puregym.com/gyms/bristol-harbourside/"
  },
  {
    "NAME": "Elmfield School For Deaf Children",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "Greystoke Avenue, Bristol BS10 6AY",
    "TELEPHONE": "0117 903 0366",
    "EMAIL": "office@elmfieldschool.co.uk",
    "WEBSITE": "http://www.elmfield.bristol.sch.uk/index.asp"
  },
  {
    "NAME": "Clifton Lawn Tennis Club",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "Beaufort Road, Bristol BS8 2JR",
    "TELEPHONE": "0117 973 4350",
    "EMAIL": "contact@cliftonlawntennisclub.co.uk",
    "WEBSITE": "https://cliftonlawntennisclub.co.uk/"
  },
  {
    "NAME": "Bristol Grammar School",
    "FACILITIES": "Health and Fitness Gym,Sports Hall,Squash Courts,Studio",
    "ADDRESS": "University Road, Bristol BS8 1SR",
    "TELEPHONE": "01179 258055",
    "EMAIL": "",
    "WEBSITE": "http://www.bristolgrammarschool.co.uk"
  },
  {
    "NAME": "Little Mead Primary Academy",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Embleton Road, Bristol BS10 6DS",
    "TELEPHONE": "0117 3773 279",
    "EMAIL": "little.mead.p@bristol-schools.uk",
    "WEBSITE": "http://www.littlemead.bristol.sch.uk/"
  },
  {
    "NAME": "New Field",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Mansion House Lodge,  Canynge Road, Bristol BS8 3LJ",
    "TELEPHONE": "0117 3157 000",
    "EMAIL": "info@cliftoncollege.com",
    "WEBSITE": "http://www.cliftoncollege.com"
  },
  {
    "NAME": "Bristol Civil Service Sports Club",
    "FACILITIES": "Grass Pitches,Sports Hall",
    "ADDRESS": "Filton Avenue, Bristol BS7 0AT",
    "TELEPHONE": "0117 951 4259",
    "EMAIL": "bcssc@btconnect.com",
    "WEBSITE": "http://bcssc.weebly.com/"
  },
  {
    "NAME": "Hmp Bristol",
    "FACILITIES": "Artificial Grass Pitch",
    "ADDRESS": "Cambridge Road, Bristol BS7 8PS",
    "TELEPHONE": "0117 372 3100",
    "EMAIL": "",
    "WEBSITE": ""
  },
  {
    "NAME": "Greenway Centre",
    "FACILITIES": "Grass Pitches,Health and Fitness Gym,Sports Hall,Studio",
    "ADDRESS": "Greenway Centre,  Doncaster Road, Bristol BS10 5PY",
    "TELEPHONE": "0117 950 3335",
    "EMAIL": "info@southmead.org",
    "WEBSITE": "http://www.southmead.org"
  },
  {
    "NAME": "Ashton Vale Playing Field",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "South Liberty Lane, Bristol BS3 2TY",
    "TELEPHONE": "07747 100 723",
    "EMAIL": "",
    "WEBSITE": "http://bishportunitedfc.weebly.com/contact-us.html"
  },
  {
    "NAME": "Trinity Academy Bristol",
    "FACILITIES": "Artificial Grass Pitch,Sports Hall",
    "ADDRESS": "Romney Avenue, Bristol BS7 9BY",
    "TELEPHONE": "0117 4509379",
    "EMAIL": "enquiries@trinityacademybristol.org",
    "WEBSITE": "https://www.trinityacademybristol.org/"
  },
  {
    "NAME": "David Lloyd (Bristol Westbury)",
    "FACILITIES": "Health and Fitness Gym,Indoor Tennis Centre,Outdoor Tennis Courts,Sports Hall,Squash Courts,Studio,Swimming Pool",
    "ADDRESS": "Greystoke Avenue, Bristol BS10 6AZ",
    "TELEPHONE": "0117 959 7140",
    "EMAIL": "bristolwestbury@davidlloyd.co.uk",
    "WEBSITE": "http://www.davidlloyd.co.uk"
  },
  {
    "NAME": "St Bedes Catholic College",
    "FACILITIES": "Artificial Grass Pitch,Athletics,Grass Pitches,Outdoor Tennis Courts,Sports Hall,Studio",
    "ADDRESS": "Long Cross, Bristol BS11 0SU",
    "TELEPHONE": "0117 377 2200",
    "EMAIL": "contact@stbedecc.org",
    "WEBSITE": "https://www.stbedescc.org/"
  },
  {
    "NAME": "Evergreen Primary Academy",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Waverley Street, Bristol BS5 0YR",
    "TELEPHONE": "0117 377 3085",
    "EMAIL": "info@evergreenprimary.academy",
    "WEBSITE": "https://evergreenprimaryacademy.clf.uk/"
  },
  {
    "NAME": "Kings Head Lane Park",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Kings Head Lane Park,  Vicarage Road, Bristol BS13 7DB",
    "TELEPHONE": "",
    "EMAIL": "sports.lettings@bristol.gov.uk",
    "WEBSITE": "https://www.bristol.gov.uk/museums-parks-sports-culture/football-in-bristol"
  },
  {
    "NAME": "St Cuthberts Church Hall",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "Sandy Park Road, Bristol BS4 3PG",
    "TELEPHONE": "01179 710523",
    "EMAIL": "",
    "WEBSITE": "https://www.achurchnearyou.com/church/19671/"
  },
  {
    "NAME": "Arnos Court Park",
    "FACILITIES": "Cycling",
    "ADDRESS": "Bath Road, Bristol BS4 3JQ",
    "TELEPHONE": "00000 000000",
    "EMAIL": "",
    "WEBSITE": "https://www.bristol.gov.uk/residents/museums-parks-sports-and-culture/parks-and-open-spaces/parks-with-play-equipment/park-finder/park?id=5"
  },
  {
    "NAME": "Full Circle Docklands Community Centre",
    "FACILITIES": "Sports Hall",
    "ADDRESS": "29 Brigstocke Road, Bristol BS2 8UA",
    "TELEPHONE": "0117 907 7164",
    "EMAIL": "admin@fullcircleproject.org.uk",
    "WEBSITE": "https://fullcircleproject.org.uk/"
  },
  {
    "NAME": "Seamills Recreation Ground",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Shirehampton Road, Bristol BS9 2EE",
    "TELEPHONE": "00000 000 000",
    "EMAIL": "",
    "WEBSITE": ""
  },
  {
    "NAME": "Bristol Manor Farm Amateur Football Club",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches",
    "ADDRESS": "Social Club,  Portway, Bristol BS9 2HS",
    "TELEPHONE": "01179 683571",
    "EMAIL": "secretary@bristolmanorfarm.com",
    "WEBSITE": "http://www.bristolmanorfarm.com"
  },
  {
    "NAME": "Collegiate School",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Health and Fitness Gym,Outdoor Tennis Courts,Sports Hall,Squash Courts",
    "ADDRESS": "Bell Hill, Bristol BS16 1BJ",
    "TELEPHONE": "0117 965 3376",
    "EMAIL": "enquiries@collegiate.org.uk",
    "WEBSITE": "https://www.collegiate.org.uk/"
  },
  {
    "NAME": "The City Academy Bristol",
    "FACILITIES": "Artificial Grass Pitch,Sports Hall",
    "ADDRESS": "Russell Town Avenue, Bristol BS5 9JH",
    "TELEPHONE": "01179542811",
    "EMAIL": "donna.stark@clf.uk",
    "WEBSITE": "http://www.cityacademysports.co.uk"
  },
  {
    "NAME": "University Of Bristol (Swimming Pool)",
    "FACILITIES": "Swimming Pool",
    "ADDRESS": "The Richmond Building, 105 Queens Road, Bristol BS8 1LN",
    "TELEPHONE": "0117 928 8810",
    "EMAIL": "",
    "WEBSITE": "http://www.bris.ac.uk/sport"
  },
  {
    "NAME": "Waycroft Academy",
    "FACILITIES": "Grass Pitches,Sports Hall",
    "ADDRESS": "Selden Road, Bristol BS14 8PS",
    "TELEPHONE": "0117 377 2198",
    "EMAIL": "info@waycroftacademy.com",
    "WEBSITE": "https://waycroftacademy.clf.uk/"
  },
  {
    "NAME": "Brislington Junior Football Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Ironmould Lane, Bristol BS4 5RT",
    "TELEPHONE": "",
    "EMAIL": "info@brislingtonjuniors.co.uk",
    "WEBSITE": "http://brislingtonjuniors.co.uk/"
  },
  {
    "NAME": "Forest Road Playing Field",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Recreation Ground,  Forest Road, Bristol BS16 3ST",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": ""
  },
  {
    "NAME": "Summerhill Infants School",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Clouds Hill Road, Bristol BS5 7LE",
    "TELEPHONE": "0117 9030243",
    "EMAIL": "summerhill.i@bristol-schools.uk",
    "WEBSITE": "https://www.summerhillinfantschool.co.uk/"
  },
  {
    "NAME": "Seat Unique Stadium (Gloucester Ccc)",
    "FACILITIES": "Grass Pitches,Health and Fitness Gym,Sports Hall,Studio",
    "ADDRESS": "Nevil Road, Bristol BS7 9EJ",
    "TELEPHONE": "0117 910 8000",
    "EMAIL": "reception@glosccc.co.uk",
    "WEBSITE": "http://www.gloscricket.co.uk"
  },
  {
    "NAME": "St Bernadette School",
    "FACILITIES": "Grass Pitches,Sports Hall,Studio",
    "ADDRESS": "Fossedale Avenue, Bristol BS14 9LS",
    "TELEPHONE": "0117 377 2050",
    "EMAIL": "info@stberns.bristol.sch.uk",
    "WEBSITE": "https://www.stberns.bristol.sch.uk/"
  },
  {
    "NAME": "The Park Knowle",
    "FACILITIES": "Grass Pitches,Health and Fitness Gym,Sports Hall,Studio",
    "ADDRESS": "The Park,  Daventry Road, Bristol BS4 1DQ",
    "TELEPHONE": "01179039770",
    "EMAIL": "",
    "WEBSITE": "http://www.theparkcentre.org.uk"
  },
  {
    "NAME": "Woodlands Academy",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Whittock Road, Bristol BS14 8DQ",
    "TELEPHONE": "0117 353 3506",
    "EMAIL": "info@wda.clf.uk",
    "WEBSITE": "https://woodlandsacademy.clf.uk/contact-us/"
  },
  {
    "NAME": "Oasis Academy John Williams",
    "FACILITIES": "Artificial Grass Pitch,Health and Fitness Gym,Sports Hall,Studio",
    "ADDRESS": "Petherton Road, Bristol BS14 9BU",
    "TELEPHONE": "01275 894680",
    "EMAIL": "info@oasisjohnwilliams.org",
    "WEBSITE": "http://www.oasisacademyjohnwilliams.org"
  },
  {
    "NAME": "Hareclive E-Act Academy",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches",
    "ADDRESS": "Moxham Drive, Bristol BS13 0HP",
    "TELEPHONE": "0117 903 0425",
    "EMAIL": "receptionhcl@e-act.org.uk",
    "WEBSITE": "https://harecliveacademy.e-act.org.uk/"
  },
  {
    "NAME": "Oasis Academy Brightstowe",
    "FACILITIES": "Grass Pitches,Outdoor Tennis Courts,Sports Hall",
    "ADDRESS": "Penpole Lane, Bristol BS11 0EB",
    "TELEPHONE": "0117 316 7330 ",
    "EMAIL": "hello@oasisbrightstowe.org",
    "WEBSITE": "http://www.oasisacademybrightstowe.org"
  },
  {
    "NAME": "University Of Bristol (Wills Hall)",
    "FACILITIES": "Outdoor Tennis Courts",
    "ADDRESS": "Wills Hall,  Parrys Lane, Bristol BS9 1AE",
    "TELEPHONE": "0117 903 4390",
    "EMAIL": "wills-hall@bristol.ac.uk",
    "WEBSITE": "http://www.bristol.ac.uk/wills-hall/"
  },
  {
    "NAME": "Canford Park Tennis Courts",
    "FACILITIES": "Grass Pitches,Outdoor Tennis Courts",
    "ADDRESS": "Canford Lane, Bristol BS9 3NX",
    "TELEPHONE": "",
    "EMAIL": "",
    "WEBSITE": "https://clubspark.lta.org.uk/CanfordPark"
  },
  {
    "NAME": "Bridge Learning Campus Sports Facilities",
    "FACILITIES": "Artificial Grass Pitch,Sports Hall",
    "ADDRESS": "Teyfant Road, Bristol BS13 0RG",
    "TELEPHONE": "0845 6430717",
    "EMAIL": "info@almsport.co.uk",
    "WEBSITE": "http://www.almsport.co.uk"
  },
  {
    "NAME": "Oasis Academy Brislington",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Sports Hall,Studio",
    "ADDRESS": "Hungerford Road, Bristol BS4 5EY",
    "TELEPHONE": "0845 6430717",
    "EMAIL": "info@almsport.co.uk",
    "WEBSITE": "http://www.almsport.co.uk"
  },
  {
    "NAME": "Henacre Bmx Track",
    "FACILITIES": "Cycling",
    "ADDRESS": "Bangrove Walk, Bristol BS11 0EY",
    "TELEPHONE": "0117 922 2700",
    "EMAIL": "sarah.blazier@bristol.gov.uk",
    "WEBSITE": "http://www.bristol.gov.uk/"
  },
  {
    "NAME": "Oasis Academy Connaught",
    "FACILITIES": "Grass Pitches,Sports Hall",
    "ADDRESS": "Leinster Avenue, Bristol BS4 1NH",
    "TELEPHONE": "01275 894590",
    "EMAIL": "info@oasisconnaught.org",
    "WEBSITE": "http://www.oasisacademyconnaught.org/"
  },
  {
    "NAME": "Perry Court E-Act Academy",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Great Hayles Road, Bristol BS14 0AX",
    "TELEPHONE": "0117 377 2168",
    "EMAIL": "receptionPER@e-act.org.uk",
    "WEBSITE": "https://perrycourtacademy.e-act.org.uk/"
  },
  {
    "NAME": "La Gym",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "20 Easton Road, Bristol BS5 0BY",
    "TELEPHONE": "0117 251 0218",
    "EMAIL": "",
    "WEBSITE": "https://lagym.uk/"
  },
  {
    "NAME": "Mercure Bristol Holland House Hotel & Spa",
    "FACILITIES": "Health and Fitness Gym,Swimming Pool",
    "ADDRESS": "Redcliff Hill, Bristol BS1 6SQ",
    "TELEPHONE": "0117 968 9850",
    "EMAIL": "",
    "WEBSITE": "https://mercuregrand.besthotelsbristol.com/"
  },
  {
    "NAME": "Anytime Fitness (Bristol Clifton)",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "48 Queens Road, Bristol BS8 1RE",
    "TELEPHONE": "0117 927 7225",
    "EMAIL": "bristol@anytimefitness.co.uk",
    "WEBSITE": "https://www.anytimefitness.co.uk/gyms/uk-0001/bristol-south-west-bs8-1re/"
  },
  {
    "NAME": "Goals (Bristol South)",
    "FACILITIES": "Artificial Grass Pitch",
    "ADDRESS": "Goals Soccer Centre,  Broomhill Road, Bristol BS4 5RG",
    "TELEPHONE": "0117 977 4455",
    "EMAIL": "bristolsouth@goalsfootball.co.uk",
    "WEBSITE": "http://www.goalsfootball.co.uk"
  },
  {
    "NAME": "Eastville Park Tennis Courts",
    "FACILITIES": "Grass Pitches,Outdoor Tennis Courts",
    "ADDRESS": "Eastville Park,  Fishponds Road, Bristol BS5 6PX",
    "TELEPHONE": "0117 3286250",
    "EMAIL": "tennis@wesport.org.uk",
    "WEBSITE": "https://clubspark.lta.org.uk/EastvillePark"
  },
  {
    "NAME": "Kingsweston Sports & Social Club",
    "FACILITIES": "Grass Pitches",
    "ADDRESS": "Napier Miles Road, Bristol BS11 0UT",
    "TELEPHONE": "",
    "EMAIL": "kingsweston.ssc@gmail.com",
    "WEBSITE": ""
  },
  {
    "NAME": "Knowle Golf Club",
    "FACILITIES": "Golf",
    "ADDRESS": "Fairway, Bristol BS4 5DF",
    "TELEPHONE": "0117 977 0660",
    "EMAIL": "office@knowlegolfclub.co.uk",
    "WEBSITE": "http://www.knowlegolfclub.co.uk"
  },
  {
    "NAME": "The Exercise Club - Clifton",
    "FACILITIES": "Health and Fitness Gym",
    "ADDRESS": "213 Whiteladies Road, Bristol BS8 2XS",
    "TELEPHONE": "0117 973 9787",
    "EMAIL": "enquiries@theexerciseclub.co.uk",
    "WEBSITE": "http://theexerciseclub.co.uk/"
  },
  {
    "NAME": "City Of Bristol Gymnastics Centre",
    "FACILITIES": "Sports Hall,Studio",
    "ADDRESS": "Teyfant Road, Bristol BS13 0RF",
    "TELEPHONE": "01173 773420",
    "EMAIL": "gymnastics@almsport.co.uk",
    "WEBSITE": "https://www.bristolgymnastics.co.uk/"
  },
  {
    "NAME": "Bristol Metropolitan Academy",
    "FACILITIES": "Artificial Grass Pitch,Grass Pitches,Sports Hall,Studio",
    "ADDRESS": "Snowdon Road, Bristol BS16 2HD",
    "TELEPHONE": "0845 6430717",
    "EMAIL": "info@almsport.co.uk",
    "WEBSITE": "http://www.almsport.co.uk"
  }
];
