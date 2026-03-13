// ===== CITY COORDINATES (lon, lat for OSRM) =====
const CITY_COORDS = {
  // Andhra Pradesh
  'Visakhapatnam': [83.2185, 17.6868],
  'Vijayawada':    [80.6480, 16.5062],
  'Tirupati':      [79.4192, 13.6288],
  'Guntur':        [80.4365, 16.3067],
  'Nellore':       [79.9865, 14.4426],
  'Kurnool':       [78.0373, 15.8281],
  'Rajahmundry':   [81.8040, 17.0005],
  'Kakinada':      [82.2475, 16.9891],
  // Arunachal Pradesh
  'Itanagar':      [93.6166, 27.0844],
  // Assam
  'Guwahati':      [91.7362, 26.1445],
  'Dibrugarh':     [94.9120, 27.4728],
  'Silchar':       [92.7789, 24.8333],
  // Bihar
  'Patna':         [85.1376, 25.6093],
  'Gaya':          [84.9994, 24.7955],
  'Muzaffarpur':   [85.3910, 26.1209],
  'Bhagalpur':     [86.9842, 25.2425],
  // Chhattisgarh
  'Raipur':        [81.6296, 21.2514],
  'Bilaspur':      [82.1409, 22.0797],
  'Durg':          [81.2849, 21.1904],
  // Delhi
  'Delhi':         [77.2090, 28.6139],
  // Goa
  'Goa':           [74.1240, 15.2993],
  // Gujarat
  'Ahmedabad':     [72.5714, 23.0225],
  'Surat':         [72.8311, 21.1702],
  'Vadodara':      [73.1812, 22.3072],
  'Rajkot':        [70.8022, 22.3039],
  'Bhavnagar':     [72.1519, 21.7645],
  'Gandhinagar':   [72.6369, 23.2156],
  'Junagadh':      [70.4579, 21.5222],
  // Haryana
  'Gurugram':      [77.0266, 28.4595],
  'Faridabad':     [77.3178, 28.4089],
  'Karnal':        [76.9905, 29.6857],
  'Panipat':       [76.9635, 29.3909],
  'Hisar':         [75.7217, 29.1492],
  // Himachal Pradesh
  'Shimla':        [77.1734, 31.1048],
  'Manali':        [77.1887, 32.2396],
  'Dharamshala':   [76.3234, 32.2190],
  // Jammu & Kashmir
  'Jammu':         [74.8570, 32.7266],
  'Srinagar':      [74.7973, 34.0837],
  // Jharkhand
  'Ranchi':        [85.3096, 23.3441],
  'Jamshedpur':    [86.1850, 22.8046],
  'Dhanbad':       [86.4304, 23.7957],
  'Bokaro':        [85.9700, 23.6693],
  // Karnataka
  'Bangalore':     [77.5946, 12.9716],
  'Mysore':        [76.6394, 12.2958],
  'Mangalore':     [74.8560, 12.9141],
  'Hubli':         [75.1240, 15.3647],
  'Belgaum':       [74.4977, 15.8497],
  'Davangere':     [75.9218, 14.4644],
  'Shimoga':       [75.5681, 13.9299],
  // Kerala
  'Kochi':         [76.2673, 9.9312],
  'Thiruvananthapuram': [76.9366, 8.5241],
  'Kozhikode':     [75.7804, 11.2588],
  'Thrissur':      [76.2144, 10.5276],
  'Kannur':        [75.3704, 11.8745],
  'Kollam':        [76.6141, 8.8932],
  'Palakkad':      [76.6548, 10.7867],
  // Madhya Pradesh
  'Bhopal':        [77.4126, 23.2599],
  'Indore':        [75.8577, 22.7196],
  'Jabalpur':      [79.9864, 23.1815],
  'Gwalior':       [78.1828, 26.2183],
  'Ujjain':        [75.7885, 23.1765],
  // Maharashtra
  'Mumbai':        [72.8777, 19.0760],
  'Pune':          [73.8567, 18.5204],
  'Nagpur':        [79.0882, 21.1458],
  'Nashik':        [73.7898, 19.9975],
  'Aurangabad':    [75.3433, 19.8762],
  'Solapur':       [75.9064, 17.6599],
  'Kolhapur':      [74.2433, 16.7050],
  'Nanded':        [77.3210, 19.1383],
  'Thane':         [72.9781, 19.2183],
  // Manipur
  'Imphal':        [93.9368, 24.8170],
  // Meghalaya
  'Shillong':      [91.8933, 25.5788],
  // Mizoram
  'Aizawl':        [92.7176, 23.7271],
  // Nagaland
  'Dimapur':       [93.7266, 25.8697],
  'Kohima':        [94.1086, 25.6751],
  // Odisha
  'Bhubaneswar':   [85.8245, 20.2961],
  'Cuttack':       [85.8830, 20.4625],
  'Rourkela':      [84.8536, 22.2604],
  'Puri':          [85.8312, 19.8135],
  // Punjab
  'Amritsar':      [74.8723, 31.6340],
  'Ludhiana':      [75.8573, 30.9010],
  'Chandigarh':    [76.7794, 30.7333],
  'Jalandhar':     [75.5762, 31.3260],
  'Patiala':       [76.3869, 30.3398],
  'Bathinda':      [74.9455, 30.2110],
  // Rajasthan
  'Jaipur':        [75.7873, 26.9124],
  'Udaipur':       [73.7125, 24.5854],
  'Jodhpur':       [73.0243, 26.2389],
  'Ajmer':         [74.6399, 26.4499],
  'Kota':          [75.8648, 25.2138],
  'Bikaner':       [73.3119, 28.0229],
  'Jaisalmer':     [70.9083, 26.9157],
  // Sikkim
  'Gangtok':       [88.6138, 27.3389],
  // Tamil Nadu
  'Chennai':       [80.2707, 13.0827],
  'Coimbatore':    [76.9558, 11.0168],
  'Madurai':       [78.1198, 9.9252],
  'Tiruchirappalli': [78.6569, 10.7905],
  'Salem':         [78.1460, 11.6643],
  'Tirunelveli':   [77.7567, 8.7139],
  'Pondicherry':   [79.8083, 11.9416],
  // Telangana
  'Hyderabad':     [78.4867, 17.3850],
  'Warangal':      [79.5941, 17.9784],
  'Nizamabad':     [78.0940, 18.6725],
  'Karimnagar':    [79.1288, 18.4386],
  // Tripura
  'Agartala':      [91.2868, 23.8315],
  // Uttar Pradesh
  'Lucknow':       [80.9462, 26.8467],
  'Agra':          [78.0081, 27.1767],
  'Varanasi':      [82.9913, 25.3176],
  'Kanpur':        [80.3319, 26.4499],
  'Prayagraj':     [81.8463, 25.4358],
  'Meerut':        [77.7064, 28.9845],
  'Noida':         [77.3910, 28.5355],
  'Gorakhpur':     [83.3732, 26.7606],
  // Uttarakhand
  'Dehradun':      [78.0322, 30.3165],
  'Haridwar':      [78.1642, 29.9457],
  'Rishikesh':     [78.2676, 30.0869],
  'Nainital':      [79.4636, 29.3803],
  // West Bengal
  'Kolkata':       [88.3639, 22.5726],
  'Siliguri':      [88.4275, 26.7271],
  'Durgapur':      [87.3119, 23.5204],
  'Asansol':       [86.9661, 23.6739],
  'Howrah':        [88.2636, 22.5958]
};

// ===== STATES & CITIES =====
const STATES_CITIES = {
  'Andhra Pradesh':    ['Visakhapatnam', 'Vijayawada', 'Tirupati', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry', 'Kakinada'],
  'Arunachal Pradesh': ['Itanagar'],
  'Assam':             ['Guwahati', 'Dibrugarh', 'Silchar'],
  'Bihar':             ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur'],
  'Chhattisgarh':      ['Raipur', 'Bilaspur', 'Durg'],
  'Delhi':             ['Delhi'],
  'Goa':               ['Goa'],
  'Gujarat':           ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Gandhinagar', 'Junagadh'],
  'Haryana':           ['Gurugram', 'Faridabad', 'Karnal', 'Panipat', 'Hisar'],
  'Himachal Pradesh':  ['Shimla', 'Manali', 'Dharamshala'],
  'Jammu & Kashmir':   ['Jammu', 'Srinagar'],
  'Jharkhand':         ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro'],
  'Karnataka':         ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum', 'Davangere', 'Shimoga'],
  'Kerala':            ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kannur', 'Kollam', 'Palakkad'],
  'Madhya Pradesh':    ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain'],
  'Maharashtra':       ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur', 'Nanded', 'Thane'],
  'Manipur':           ['Imphal'],
  'Meghalaya':         ['Shillong'],
  'Mizoram':           ['Aizawl'],
  'Nagaland':          ['Dimapur', 'Kohima'],
  'Odisha':            ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Puri'],
  'Punjab':            ['Amritsar', 'Ludhiana', 'Chandigarh', 'Jalandhar', 'Patiala', 'Bathinda'],
  'Rajasthan':         ['Jaipur', 'Udaipur', 'Jodhpur', 'Ajmer', 'Kota', 'Bikaner', 'Jaisalmer'],
  'Sikkim':            ['Gangtok'],
  'Tamil Nadu':        ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Pondicherry'],
  'Telangana':         ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar'],
  'Tripura':           ['Agartala'],
  'Uttar Pradesh':     ['Lucknow', 'Agra', 'Varanasi', 'Kanpur', 'Prayagraj', 'Meerut', 'Noida', 'Gorakhpur'],
  'Uttarakhand':       ['Dehradun', 'Haridwar', 'Rishikesh', 'Nainital'],
  'West Bengal':       ['Kolkata', 'Siliguri', 'Durgapur', 'Asansol', 'Howrah']
};

// ===== MOCK BUS DATABASE =====

const BUSES = [
  // Delhi → Mumbai (3 buses)
  {
    id: 1,
    operator: 'Royal Cruiser Travels',
    from: 'Delhi',
    to: 'Mumbai',
    departure_time: '21:00',
    arrival_time: '09:30',
    duration: '12h 30m',
    price: 0.0020,
    bus_type: 'Luxury Volvo',
    rating: 4.5,
    totalSeats: 32,
    bookedSeats: [3, 7, 12, 15, 22, 28, 31]
  },
  {
    id: 2,
    operator: 'Express Line Motors',
    from: 'Delhi',
    to: 'Mumbai',
    departure_time: '18:00',
    arrival_time: '08:00',
    duration: '14h 00m',
    price: 0.0015,
    bus_type: 'AC Seater',
    rating: 4.0,
    totalSeats: 32,
    bookedSeats: [1, 5, 9, 14, 20, 26]
  },
  {
    id: 3,
    operator: 'NightRider Bus',
    from: 'Delhi',
    to: 'Mumbai',
    departure_time: '22:30',
    arrival_time: '12:00',
    duration: '13h 30m',
    price: 0.0010,
    bus_type: 'Non-AC Sleeper',
    rating: 3.5,
    totalSeats: 32,
    bookedSeats: [2, 6, 11, 17, 25, 29, 30, 32]
  },

  // Mumbai → Delhi (2 buses)
  {
    id: 4,
    operator: 'Capital Express',
    from: 'Mumbai',
    to: 'Delhi',
    departure_time: '19:00',
    arrival_time: '07:30',
    duration: '12h 30m',
    price: 0.0020,
    bus_type: 'AC Sleeper',
    rating: 4.3,
    totalSeats: 32,
    bookedSeats: [2, 8, 14, 19, 24, 30]
  },
  {
    id: 5,
    operator: 'Rajdhani Roadways',
    from: 'Mumbai',
    to: 'Delhi',
    departure_time: '20:30',
    arrival_time: '10:00',
    duration: '13h 30m',
    price: 0.0018,
    bus_type: 'Luxury Volvo',
    rating: 4.6,
    totalSeats: 32,
    bookedSeats: [1, 5, 10, 16, 22, 27, 32]
  },

  // Mumbai ↔ Pune (2 buses)
  {
    id: 6,
    operator: 'Deccan Queen Travels',
    from: 'Mumbai',
    to: 'Pune',
    departure_time: '06:00',
    arrival_time: '10:00',
    duration: '4h 00m',
    price: 0.0008,
    bus_type: 'AC Seater',
    rating: 4.2,
    totalSeats: 32,
    bookedSeats: [4, 8, 13, 19, 25]
  },
  {
    id: 7,
    operator: 'Lakeview Travels',
    from: 'Pune',
    to: 'Mumbai',
    departure_time: '08:00',
    arrival_time: '12:00',
    duration: '4h 00m',
    price: 0.0006,
    bus_type: 'Non-AC Sleeper',
    rating: 3.8,
    totalSeats: 32,
    bookedSeats: [2, 9, 13, 20, 24, 28, 31]
  },

  // Bangalore ↔ Chennai (3 buses)
  {
    id: 8,
    operator: 'South Star Travels',
    from: 'Bangalore',
    to: 'Chennai',
    departure_time: '07:00',
    arrival_time: '13:00',
    duration: '6h 00m',
    price: 0.0010,
    bus_type: 'AC Seater',
    rating: 4.1,
    totalSeats: 32,
    bookedSeats: [2, 10, 16, 21, 27, 32]
  },
  {
    id: 9,
    operator: 'Coastal Rider',
    from: 'Chennai',
    to: 'Bangalore',
    departure_time: '22:00',
    arrival_time: '05:00',
    duration: '7h 00m',
    price: 0.0011,
    bus_type: 'AC Sleeper',
    rating: 4.4,
    totalSeats: 32,
    bookedSeats: [5, 9, 17, 23, 30]
  },
  {
    id: 10,
    operator: 'SilkRoute Express',
    from: 'Bangalore',
    to: 'Chennai',
    departure_time: '23:00',
    arrival_time: '05:30',
    duration: '6h 30m',
    price: 0.0013,
    bus_type: 'Luxury Volvo',
    rating: 4.7,
    totalSeats: 32,
    bookedSeats: [1, 4, 8, 15, 29]
  },

  // Hyderabad → Bangalore (2 buses)
  {
    id: 11,
    operator: 'Nizam Express',
    from: 'Hyderabad',
    to: 'Bangalore',
    departure_time: '20:00',
    arrival_time: '06:00',
    duration: '10h 00m',
    price: 0.0018,
    bus_type: 'AC Sleeper',
    rating: 4.0,
    totalSeats: 32,
    bookedSeats: [1, 3, 7, 14, 18, 23, 28]
  },
  {
    id: 12,
    operator: 'Deccan Travels',
    from: 'Hyderabad',
    to: 'Bangalore',
    departure_time: '21:30',
    arrival_time: '08:00',
    duration: '10h 30m',
    price: 0.0014,
    bus_type: 'AC Seater',
    rating: 3.9,
    totalSeats: 32,
    bookedSeats: [3, 6, 12, 19, 25, 28, 31]
  },

  // Delhi → Jaipur
  {
    id: 13,
    operator: 'Pink City Liner',
    from: 'Delhi',
    to: 'Jaipur',
    departure_time: '05:30',
    arrival_time: '11:00',
    duration: '5h 30m',
    price: 0.0009,
    bus_type: 'AC Seater',
    rating: 4.2,
    totalSeats: 32,
    bookedSeats: [5, 11, 15, 26, 32]
  },

  // Delhi → Kolkata
  {
    id: 14,
    operator: 'Howrah Roadways',
    from: 'Delhi',
    to: 'Kolkata',
    departure_time: '16:00',
    arrival_time: '10:00',
    duration: '18h 00m',
    price: 0.0025,
    bus_type: 'Luxury Volvo',
    rating: 4.3,
    totalSeats: 32,
    bookedSeats: [4, 8, 12, 16, 22, 27, 30]
  },

  // Mumbai → Ahmedabad
  {
    id: 15,
    operator: 'Gujarat Express',
    from: 'Mumbai',
    to: 'Ahmedabad',
    departure_time: '23:00',
    arrival_time: '07:00',
    duration: '8h 00m',
    price: 0.0012,
    bus_type: 'AC Sleeper',
    rating: 4.1,
    totalSeats: 32,
    bookedSeats: [3, 7, 15, 19, 25, 29]
  },

  // Mumbai ↔ Goa (3 buses)
  {
    id: 16,
    operator: 'Konkan Cruiser',
    from: 'Mumbai',
    to: 'Goa',
    departure_time: '20:00',
    arrival_time: '08:00',
    duration: '12h 00m',
    price: 0.0016,
    bus_type: 'AC Sleeper',
    rating: 4.4,
    totalSeats: 32,
    bookedSeats: [1, 4, 10, 15, 21, 26, 32]
  },
  {
    id: 17,
    operator: 'Beach Rider Travels',
    from: 'Mumbai',
    to: 'Goa',
    departure_time: '18:30',
    arrival_time: '07:30',
    duration: '13h 00m',
    price: 0.0009,
    bus_type: 'Non-AC Sleeper',
    rating: 3.6,
    totalSeats: 32,
    bookedSeats: [3, 8, 12, 18, 22, 27, 29, 31]
  },
  {
    id: 18,
    operator: 'Goa Express Lines',
    from: 'Goa',
    to: 'Mumbai',
    departure_time: '19:00',
    arrival_time: '07:00',
    duration: '12h 00m',
    price: 0.0014,
    bus_type: 'Luxury Volvo',
    rating: 4.5,
    totalSeats: 32,
    bookedSeats: [2, 6, 11, 17, 23, 30]
  },

  // Hyderabad → Chennai
  {
    id: 19,
    operator: 'Charminar Express',
    from: 'Hyderabad',
    to: 'Chennai',
    departure_time: '19:30',
    arrival_time: '06:30',
    duration: '11h 00m',
    price: 0.0017,
    bus_type: 'AC Sleeper',
    rating: 4.0,
    totalSeats: 32,
    bookedSeats: [1, 6, 11, 16, 22, 27, 32]
  },

  // Pune → Goa
  {
    id: 20,
    operator: 'Sahyadri Roadways',
    from: 'Pune',
    to: 'Goa',
    departure_time: '22:00',
    arrival_time: '08:30',
    duration: '10h 30m',
    price: 0.0011,
    bus_type: 'AC Seater',
    rating: 3.9,
    totalSeats: 32,
    bookedSeats: [3, 7, 13, 19, 24, 28]
  },

  // Bangalore → Goa
  {
    id: 21,
    operator: 'Sunset Travels',
    from: 'Bangalore',
    to: 'Goa',
    departure_time: '21:00',
    arrival_time: '07:00',
    duration: '10h 00m',
    price: 0.0013,
    bus_type: 'Luxury Volvo',
    rating: 4.6,
    totalSeats: 32,
    bookedSeats: [5, 9, 14, 20, 25, 31]
  }
];

// ===== OPERATOR POOL (for dynamic generation) =====
const OPERATORS = [
  'SRS Travels', 'VRL Travels', 'KPN Travels', 'Parveen Travels',
  'Orange Travels', 'IntrCity SmartBus', 'Neeta Travels', 'Paulo Travels',
  'Jabbar Travels', 'KSRTC Premium', 'APSRTC Garuda', 'TSRTC Rajadhani',
  'SETC Ultra Deluxe', 'Kallada Travels', 'SVR Travels', 'SRM Travels',
  'Greenline Travels', 'Hans Travels', 'Mahasagar Travels', 'National Travels',
  'Kaveri Travels', 'Sharma Transports', 'Kesineni Travels', 'Morning Star Travels',
  'Eagle Travels', 'Raj National Express', 'Durgamba Motors', 'MSRTC Shivshahi',
  'Sai Anjana Travels', 'Dolphin Travels'
];

const BUS_TYPES = ['Luxury Volvo', 'AC Sleeper', 'AC Seater', 'Non-AC Sleeper', 'Non-AC Seater'];
const DEPARTURE_TIMES = ['05:00', '06:30', '08:00', '10:00', '13:00', '15:30', '17:00', '18:30', '20:00', '21:30', '22:00', '23:00'];

// Seeded random from string (deterministic per route)
function seededRandom(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  return function() {
    h = h ^ (h >>> 16); h = Math.imul(h, 0x45d9f3b);
    h = h ^ (h >>> 16); h = Math.imul(h, 0x45d9f3b);
    h = h ^ (h >>> 16);
    return (h >>> 0) / 4294967296;
  };
}

function generateBusesForRoute(from, to, routeInfo) {
  const seed = `${from}-${to}`;
  const rand = seededRandom(seed);
  const busCount = 2 + Math.floor(rand() * 3); // 2-4 buses per route
  const generated = [];

  for (let i = 0; i < busCount; i++) {
    const depTime = DEPARTURE_TIMES[Math.floor(rand() * DEPARTURE_TIMES.length)];
    const busType = BUS_TYPES[Math.floor(rand() * BUS_TYPES.length)];
    const operator = OPERATORS[Math.floor(rand() * OPERATORS.length)];
    const rating = +(3.5 + rand() * 1.4).toFixed(1); // 3.5 – 4.9

    // Price based on distance: ~0.0001 ETH per 100km, varies by bus type
    const baseDist = routeInfo ? routeInfo.distanceKm : 500;
    const typeMultiplier = busType === 'Luxury Volvo' ? 1.6 : busType === 'AC Sleeper' ? 1.3 : busType === 'AC Seater' ? 1.0 : busType === 'Non-AC Sleeper' ? 0.7 : 0.5;
    const price = +((baseDist / 100000) * typeMultiplier * (0.8 + rand() * 0.4)).toFixed(4);

    // Random booked seats (4-10)
    const bookedCount = 4 + Math.floor(rand() * 7);
    const bookedSeats = [];
    while (bookedSeats.length < bookedCount) {
      const s = 1 + Math.floor(rand() * 32);
      if (!bookedSeats.includes(s)) bookedSeats.push(s);
    }

    generated.push({
      id: 1000 + Math.floor(rand() * 90000) + i, // unique per route via seed
      operator,
      from,
      to,
      departure_time: depTime,
      arrival_time: '', // computed dynamically from routeInfo
      duration: '',     // computed dynamically from routeInfo
      price,
      bus_type: busType,
      rating,
      totalSeats: 32,
      bookedSeats
    });
  }
  return generated;
}

// ===== STATE =====
let state = {
  selectedBus: null,
  selectedSeats: [],
  from: '',
  to: '',
  date: '',
  routeInfo: null,
  currentResults: []  // holds search results (predefined or generated)
};

// ===== DOM HELPERS =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== CACHED DOM ELEMENTS =====
const els = {
  fromSelect: $('#from'),
  toSelect: $('#to'),
  dateInput: $('#date'),
  btnSearch: $('#btnSearch'),
  btnSwap: $('#btnSwap'),
  sectionSearch: $('#sectionSearch'),
  sectionSeats: $('#sectionSeats'),
  sectionReview: $('#sectionReview'),
  sectionTicket: $('#sectionTicket'),
  resultsWrapper: $('#resultsWrapper'),
  resultsTitle: $('#resultsTitle'),
  resultsCount: $('#resultsCount'),
  busList: $('#busList'),
  seatGrid: $('#seatGrid'),
  busLabel: $('#busLabel'),
  btnContinue: $('#btnContinue'),
  btnPay: $('#btnPay'),
  btnNewBooking: $('#btnNewBooking'),
  toast: $('#toast'),
  // Summary elements
  sumRoute: $('#sumRoute'),
  sumOperator: $('#sumOperator'),
  sumType: $('#sumType'),
  sumDate: $('#sumDate'),
  sumDeparture: $('#sumDeparture'),
  sumPricePerSeat: $('#sumPricePerSeat'),
  sumTotal: $('#sumTotal'),
  selectedSeatTags: $('#selectedSeatTags')
};

// ===== INIT =====
function init() {
  populateCities();
  setMinDate();
  bindEvents();
}

function populateCities() {
  let html = '<option value="">Select city</option>';
  for (const [state, cities] of Object.entries(STATES_CITIES)) {
    html += `<optgroup label="${state}">`;
    cities.forEach(c => { html += `<option value="${c}">${c}</option>`; });
    html += '</optgroup>';
  }
  els.fromSelect.innerHTML = html;
  els.toSelect.innerHTML = html;
}

function setMinDate() {
  const today = new Date().toISOString().split('T')[0];
  els.dateInput.min = today;
  els.dateInput.value = today;
}

// ===== EVENTS =====
function bindEvents() {
  els.btnSwap.addEventListener('click', swapCities);
  els.btnSearch.addEventListener('click', searchBuses);
  els.btnContinue.addEventListener('click', showReview);
  els.btnPay.addEventListener('click', handlePayment);
  els.btnNewBooking.addEventListener('click', resetBooking);
  $('#btnDownloadTicket').addEventListener('click', downloadTicket);

  // CTA button scrolls to search section
  $('#btnCTA').addEventListener('click', () => {
    $('#searchArea').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Mobile hamburger menu
  const hamburger = $('#navHamburger');
  const navLinks = $('#navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Nav link clicks
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      // Update active state
      $$('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Close mobile menu
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');

      const section = link.dataset.section;
      if (section === 'home') {
        e.preventDefault();
        showSection('sectionSearch');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (section === 'routes') {
        e.preventDefault();
        showSection('sectionSearch');
        setTimeout(() => {
          $('#searchArea').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      } else if (section === 'contact') {
        e.preventDefault();
        showSection('sectionSearch');
        setTimeout(() => {
          $('#infoSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      } else if (section === 'tickets') {
        e.preventDefault();
        renderMyTickets();
        showSection('sectionMyTickets');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  $('#btnBackToResults').addEventListener('click', () => {
    showSection('sectionSearch');
    // Keep results visible
    els.resultsWrapper.classList.remove('hidden');
  });
  $('#btnBackToSeats').addEventListener('click', () => showSection('sectionSeats'));
}

function swapCities() {
  const temp = els.fromSelect.value;
  els.fromSelect.value = els.toSelect.value;
  els.toSelect.value = temp;
}

// ===== NAVIGATION =====
function showSection(id) {
  ['sectionSearch', 'sectionSeats', 'sectionReview', 'sectionTicket', 'sectionMyTickets'].forEach(s => {
    $(`#${s}`).classList.add('hidden');
  });
  $(`#${id}`).classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== OSRM ROUTE API =====
const routeCache = {};

async function fetchRouteInfo(fromCity, toCity) {
  const key = `${fromCity}-${toCity}`;
  if (routeCache[key]) return routeCache[key];

  const from = CITY_COORDS[fromCity];
  const to = CITY_COORDS[toCity];
  if (!from || !to) return null;

  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${from[0]},${from[1]};${to[0]},${to[1]}?overview=false`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.code === 'Ok' && data.routes.length > 0) {
      const route = data.routes[0];
      const distKm = Math.round(route.distance / 1000);
      const durationSec = route.duration;
      // Bus travel takes ~1.4x longer than driving (stops, speed limits)
      const busDurationSec = durationSec * 1.4;
      const hours = Math.floor(busDurationSec / 3600);
      const mins = Math.round((busDurationSec % 3600) / 60);
      const info = {
        distanceKm: distKm,
        durationText: `${hours}h ${mins.toString().padStart(2, '0')}m`,
        durationSec: busDurationSec
      };
      routeCache[key] = info;
      return info;
    }
  } catch (err) {
    console.warn('OSRM fetch failed:', err);
  }
  return null;
}

// ===== SEARCH =====
async function searchBuses() {
  const from = els.fromSelect.value;
  const to = els.toSelect.value;
  const date = els.dateInput.value;

  if (!from || !to) return showToast('Please select departure and destination');
  if (from === to) return showToast('Departure and destination cannot be the same');
  if (!date) return showToast('Please select a travel date');

  state.from = from;
  state.to = to;
  state.date = date;

  // Show loading state
  const btnOriginal = els.btnSearch.innerHTML;
  els.btnSearch.innerHTML = `<span class="spinner"></span> Searching...`;
  els.btnSearch.disabled = true;
  els.btnSearch.classList.add('btn-loading');

  try {
    // Fetch real distance & duration from OSRM
    const routeInfo = await fetchRouteInfo(from, to);
    state.routeInfo = routeInfo;

    let results = BUSES.filter(b =>
      b.from.toLowerCase() === from.toLowerCase() &&
      b.to.toLowerCase() === to.toLowerCase()
    );

    // Auto-generate buses if no predefined ones exist for this route
    if (results.length === 0) {
      results = generateBusesForRoute(from, to, routeInfo);
    }

    state.currentResults = results;
    renderBusList(results, routeInfo);

    els.resultsWrapper.classList.remove('hidden');
    const distLabel = routeInfo ? ` · ${routeInfo.distanceKm} km` : '';
    els.resultsTitle.textContent = `${from} → ${to}${distLabel}`;
    els.resultsCount.textContent = results.length === 0
      ? 'No buses found'
      : `${results.length} bus${results.length > 1 ? 'es' : ''} found`;

    setTimeout(() => {
      els.resultsWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  } finally {
    els.btnSearch.innerHTML = btnOriginal;
    els.btnSearch.disabled = false;
    els.btnSearch.classList.remove('btn-loading');
  }
}

// ===== CALC ARRIVAL TIME from departure + duration =====
function calcArrival(departureTime, durationSec) {
  const [h, m] = departureTime.split(':').map(Number);
  const totalMin = h * 60 + m + Math.round(durationSec / 60);
  const arrH = Math.floor(totalMin / 60) % 24;
  const arrM = totalMin % 60;
  return `${arrH.toString().padStart(2, '0')}:${arrM.toString().padStart(2, '0')}`;
}

// ===== RENDER BUS RESULT CARDS =====
function renderBusList(buses, routeInfo) {
  if (buses.length === 0) {
    els.busList.innerHTML = `
      <div class="glass no-results">
        <div class="no-results-icon">🔍</div>
        <h3>No buses found on this route</h3>
        <p>Try swapping cities or pick a different route.</p>
      </div>`;
    return;
  }

  els.busList.innerHTML = buses.map(bus => {
    const available = bus.totalSeats - bus.bookedSeats.length;
    const lowSeats = available <= 10;
    const stars = renderStars(bus.rating);

    // Use OSRM duration if available, else fall back to mock data
    const duration = routeInfo ? routeInfo.durationText : bus.duration;
    // Compute arrival time from departure + real duration
    const arrival = routeInfo ? calcArrival(bus.departure_time, routeInfo.durationSec) : bus.arrival_time;
    // Distance label for card
    const distTag = routeInfo ? `<span class="dist-tag">${routeInfo.distanceKm} km</span>` : '';

    return `
      <div class="bus-card glass" data-bus-id="${bus.id}">

        <div class="bus-card-top">
          <div class="bus-operator">
            <span class="operator-name">${bus.operator}</span>
            <span class="bus-type-badge">${bus.bus_type}</span>
          </div>
          <div class="bus-price-block">
            <span class="bus-price">${bus.price} ETH</span>
            <span class="price-label">per seat</span>
          </div>
        </div>

        <div class="bus-card-middle">
          <div class="time-block">
            <span class="time">${bus.departure_time}</span>
            <span class="city">${bus.from}</span>
          </div>
          <div class="duration-line">
            <div class="line"></div>
            <span class="dur-label">${duration}</span>
            ${distTag}
            <div class="line"></div>
          </div>
          <div class="time-block arrival">
            <span class="time">${arrival}</span>
            <span class="city">${bus.to}</span>
          </div>
        </div>

        <div class="bus-card-bottom">
          <div class="bus-extras">
            <span class="bus-rating">${stars} ${bus.rating}</span>
            <span class="dot-sep"></span>
            <span class="bus-seats ${lowSeats ? 'low' : ''}">${available} seat${available !== 1 ? 's' : ''} left</span>
          </div>
          <button class="btn-select" data-bus-id="${bus.id}">Select Bus</button>
        </div>

      </div>`;
  }).join('');

  els.busList.querySelectorAll('.btn-select').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const busId = parseInt(btn.dataset.busId);
      selectBus(busId);
    });
  });
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '<span class="stars">' +
    '★'.repeat(full) +
    (half ? '⯨' : '') +
    '<span class="star-empty">' + '★'.repeat(empty) + '</span>' +
    '</span>';
}

// ===== SELECT BUS → OPEN SEAT MAP =====
function selectBus(busId) {
  state.selectedBus = state.currentResults.find(b => b.id === busId) || BUSES.find(b => b.id === busId);
  state.selectedSeats = [];

  els.busLabel.textContent = `${state.selectedBus.operator} — ${state.selectedBus.bus_type}`;
  els.btnContinue.classList.add('hidden');

  populateSummary();
  renderSeatGrid();
  updateSummarySeats();
  showSection('sectionSeats');
}

// ===== POPULATE SUMMARY (static info) =====
function populateSummary() {
  const bus = state.selectedBus;
  const arrival = state.routeInfo ? calcArrival(bus.departure_time, state.routeInfo.durationSec) : bus.arrival_time;
  els.sumRoute.textContent = `${state.from} → ${state.to}`;
  els.sumOperator.textContent = bus.operator;
  els.sumType.textContent = bus.bus_type;
  els.sumDate.textContent = formatDate(state.date);
  els.sumDeparture.textContent = `${bus.departure_time} → ${arrival}`;
  els.sumPricePerSeat.textContent = `${bus.price} ETH`;
}

// ===== RENDER 32-SEAT GRID (2 + aisle + 2) =====
function renderSeatGrid() {
  const bus = state.selectedBus;
  const totalSeats = bus.totalSeats; // 32
  const seatsPerRow = 4;
  const rows = Math.ceil(totalSeats / seatsPerRow);
  let html = '';
  let seatNum = 1;

  for (let row = 0; row < rows; row++) {
    // Left pair (2 seats)
    for (let col = 0; col < 2; col++) {
      if (seatNum <= totalSeats) {
        const isBooked = bus.bookedSeats.includes(seatNum);
        const cls = isBooked ? 'seat booked' : 'seat';
        html += `<div class="${cls}" data-seat="${seatNum}">${seatNum}</div>`;
        seatNum++;
      }
    }

    // Aisle gap
    html += `<div class="seat aisle"></div>`;

    // Right pair (2 seats)
    for (let col = 0; col < 2; col++) {
      if (seatNum <= totalSeats) {
        const isBooked = bus.bookedSeats.includes(seatNum);
        const cls = isBooked ? 'seat booked' : 'seat';
        html += `<div class="${cls}" data-seat="${seatNum}">${seatNum}</div>`;
        seatNum++;
      }
    }
  }

  els.seatGrid.innerHTML = html;

  // Bind seat clicks
  els.seatGrid.querySelectorAll('.seat:not(.booked):not(.aisle)').forEach(seat => {
    seat.addEventListener('click', () => toggleSeat(seat));
  });
}

// ===== TOGGLE SEAT =====
function toggleSeat(seatEl) {
  const seatNum = parseInt(seatEl.dataset.seat);

  if (seatEl.classList.contains('selected')) {
    seatEl.classList.remove('selected');
    state.selectedSeats = state.selectedSeats.filter(s => s !== seatNum);
  } else {
    if (state.selectedSeats.length >= 5) {
      return showToast('Maximum 5 seats can be selected');
    }
    seatEl.classList.add('selected');
    state.selectedSeats.push(seatNum);
  }

  updateSummarySeats();
}

// ===== UPDATE SUMMARY SEATS (live) =====
function updateSummarySeats() {
  const bus = state.selectedBus;
  const sorted = [...state.selectedSeats].sort((a, b) => a - b);
  const count = sorted.length;
  const total = (bus.price * count).toFixed(4);

  // Seat tags
  if (count === 0) {
    els.selectedSeatTags.innerHTML = `<span class="no-seats-msg">Click a seat to select</span>`;
  } else {
    els.selectedSeatTags.innerHTML = sorted.map(s =>
      `<span class="seat-tag">Seat ${s}</span>`
    ).join('');
  }

  // Total price
  els.sumTotal.textContent = `${total} ETH`;

  // Continue button
  if (count > 0) {
    els.btnContinue.classList.remove('hidden');
    els.btnContinue.textContent = `Continue to Payment — ${count} seat${count > 1 ? 's' : ''}`;
  } else {
    els.btnContinue.classList.add('hidden');
  }
}

// ===== REVIEW =====
function showReview() {
  const bus = state.selectedBus;
  const total = (bus.price * state.selectedSeats.length).toFixed(4);

  const arrival = state.routeInfo ? calcArrival(bus.departure_time, state.routeInfo.durationSec) : bus.arrival_time;
  $('#revRoute').textContent = `${state.from} → ${state.to}`;
  $('#revBus').textContent = `${bus.operator} (${bus.bus_type})`;
  $('#revDate').textContent = formatDate(state.date);
  $('#revTime').textContent = `${bus.departure_time} → ${arrival}`;
  $('#revSeats').textContent = state.selectedSeats.sort((a, b) => a - b).join(', ');
  $('#revTotal').textContent = `${total} ETH`;

  showSection('sectionReview');
}

// ===== GENERATE BOOKING ID =====
function generateBookingId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `TXR-${suffix}`;
}

// ===== PAYMENT =====
async function handlePayment() {
  // Auth gate — block payment if not logged in
  const tixxerUser = requireTixxerAuth();
  if (!tixxerUser) return;

  const bus = state.selectedBus;
  const total = (bus.price * state.selectedSeats.length).toFixed(4);

  // Ensure wallet is connected before proceeding
  if (!walletState.connected) {
    showToast('Please connect your wallet first');
    const account = await connectWallet();
    if (!account) return;
  }

  // Ensure we're on Sepolia
  if (!walletState.onSepolia) {
    showToast('Please switch to Sepolia testnet');
    await switchToSepolia();
    await checkNetwork();
    updateWalletUI();
    if (!walletState.onSepolia) return;
  }

  try {
    els.btnPay.innerHTML = `<span class="spinner"></span> Processing...`;
    els.btnPay.disabled = true;
    els.btnPay.classList.add('btn-loading');

    const txHash = await payWithMetaMask(total);
    const bookingId = generateBookingId();

    const arrival = state.routeInfo ? calcArrival(bus.departure_time, state.routeInfo.durationSec) : bus.arrival_time;

    // Populate boarding pass
    $('#tickBookingId').textContent = bookingId;
    $('#tickFrom').textContent = state.from;
    $('#tickTo').textContent = state.to;
    $('#tickOperator').textContent = bus.operator;
    $('#tickDate').textContent = formatDate(state.date);
    $('#tickDeparture').textContent = bus.departure_time;
    $('#tickArrival').textContent = arrival;
    $('#tickSeats').textContent = state.selectedSeats.sort((a, b) => a - b).join(', ');
    $('#tickBusType').textContent = bus.bus_type;
    $('#tickWallet').textContent = walletState.account;
    $('#tickTx').textContent = txHash;

    // Save ticket to localStorage + MongoDB
    const ticketData = {
      id: bookingId,
      from: state.from,
      to: state.to,
      operator: bus.operator,
      busType: bus.bus_type,
      date: formatDate(state.date),
      departure: bus.departure_time,
      arrival: arrival,
      seats: state.selectedSeats.sort((a, b) => a - b).join(', '),
      total: total + ' ETH',
      txHash: txHash,
      wallet: walletState.account,
      receiver: RECEIVER_ADDRESS,
      bookedAt: new Date().toISOString()
    };
    saveTicket(ticketData);
    saveBookingToDb(ticketData);

    showSection('sectionTicket');
    showToast('Booking confirmed!');
  } catch (err) {
    if (err.code === 4001) {
      showToast('Transaction rejected by user');
    } else {
      showToast(err.message || 'Payment failed');
    }
  } finally {
    els.btnPay.textContent = 'Pay with MetaMask';
    els.btnPay.disabled = false;
    els.btnPay.classList.remove('btn-loading');
  }
}

// ===== DOWNLOAD TICKET =====
async function downloadTicket() {
  const passEl = $('#boardingPass');
  const btn = $('#btnDownloadTicket');

  try {
    btn.innerHTML = `<span class="spinner"></span> Generating...`;
    btn.disabled = true;

    const canvas = await html2canvas(passEl, {
      backgroundColor: '#F3E7D8',
      scale: 2,
      useCORS: true,
      logging: false
    });

    const link = document.createElement('a');
    link.download = `TixxerBus-${$('#tickBookingId').textContent}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    showToast('Ticket downloaded!');
  } catch (err) {
    showToast('Download failed. Try a screenshot instead.');
  } finally {
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 8px;">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
      Download Ticket`;
    btn.disabled = false;
  }
}

// ===== MY TICKETS (localStorage + MongoDB) =====
function saveTicket(ticket) {
  const tickets = JSON.parse(localStorage.getItem('tixxer_tickets') || '[]');
  tickets.unshift(ticket);
  localStorage.setItem('tixxer_tickets', JSON.stringify(tickets));
}

async function saveBookingToDb(ticket) {
  try {
    await fetch('/api/save-booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ticket)
    });
  } catch (err) {
    console.warn('MongoDB save failed (offline?):', err);
  }
}

function renderMyTickets() {
  const tickets = JSON.parse(localStorage.getItem('tixxer_tickets') || '[]');
  const container = $('#myTicketsList');
  const noMsg = $('#noTicketsMsg');

  if (tickets.length === 0) {
    noMsg.classList.remove('hidden');
    // Remove any rendered cards
    container.querySelectorAll('.my-ticket-card').forEach(c => c.remove());
    return;
  }

  noMsg.classList.add('hidden');
  // Clear old cards
  container.querySelectorAll('.my-ticket-card').forEach(c => c.remove());

  tickets.forEach(t => {
    const card = document.createElement('div');
    card.className = 'my-ticket-card';
    card.innerHTML = `
      <div class="my-ticket-top">
        <div class="my-ticket-route">
          <span class="my-ticket-city">${t.from}</span>
          <svg class="my-ticket-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m0 0l-4-4m4 4l-4 4"/></svg>
          <span class="my-ticket-city">${t.to}</span>
        </div>
        <span class="my-ticket-id">${t.id}</span>
      </div>
      <div class="my-ticket-details">
        <div class="my-ticket-detail">
          <span class="my-ticket-label">Operator</span>
          <span class="my-ticket-value">${t.operator}</span>
        </div>
        <div class="my-ticket-detail">
          <span class="my-ticket-label">Date</span>
          <span class="my-ticket-value">${t.date}</span>
        </div>
        <div class="my-ticket-detail">
          <span class="my-ticket-label">Departure</span>
          <span class="my-ticket-value">${t.departure}</span>
        </div>
        <div class="my-ticket-detail">
          <span class="my-ticket-label">Seat(s)</span>
          <span class="my-ticket-value">${t.seats}</span>
        </div>
        <div class="my-ticket-detail">
          <span class="my-ticket-label">Total</span>
          <span class="my-ticket-value">${t.total}</span>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// ===== RESET =====
function resetBooking() {
  state = { selectedBus: null, selectedSeats: [], from: '', to: '', date: '', routeInfo: null, currentResults: [] };
  els.fromSelect.value = '';
  els.toSelect.value = '';
  setMinDate();
  els.resultsWrapper.classList.add('hidden');
  showSection('sectionSearch');
}

// ===== HELPERS =====
function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(els.toast._timer);
  els.toast._timer = setTimeout(() => els.toast.classList.add('hidden'), 3000);
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);
