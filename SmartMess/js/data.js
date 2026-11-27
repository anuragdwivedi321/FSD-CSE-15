export const STUDENT_PROFILE = {
  rollNumber: 'CS26-042',
  name: 'Aryan Sharma',
  hostel: 'Hostel Block A (Boys)',
  roomNo: 'A-312',
  role: 'student',
  balanceMeals: 24,
  totalMeals: 30,
  planType: 'Semester Mess Plan'
};

export const STAFF_PROFILE = {
  staffId: 'MESS-STAFF-15',
  name: 'Raghuveer (Mess Supervisor)',
  counter: 'Counter 02 - Special Lunch',
  role: 'staff'
};

export const FOOD_IMAGES = {
  royalThali: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=700&q=80',
  regularThali: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
  jainThali: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80',
  fitnessThali: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80',
  paneerButter: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80',
  dalTadka: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80',
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
  choleBhature: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=700&q=80',
  dosa: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80',
  pavBhaji: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=700&q=80'
};

export const THALI_OPTIONS = [
  {
    id: 'royal',
    title: 'Special Royal Lunch Thali',
    tag: 'Popular',
    calories: '760 kcal',
    macros: 'P: 28g • C: 84g • F: 26g',
    image: FOOD_IMAGES.royalThali,
    items: ['Paneer Butter Masala', 'Dal Tadka', 'Jeera Basmati Rice', '4 Butter Rotis', 'Boondi Raita', 'Gulab Jamun']
  },
  {
    id: 'regular',
    title: 'Classic Homestyle Thali',
    tag: 'Everyday',
    calories: '650 kcal',
    macros: 'P: 20g • C: 74g • F: 18g',
    image: FOOD_IMAGES.regularThali,
    items: ['Aloo Matar Gravy', 'Yellow Moong Dal', 'Steamed Rice', '4 Wholewheat Phulkas', 'Fresh Curd', 'Green Salad']
  },
  {
    id: 'jain',
    title: 'Jain Satvik Thali',
    tag: 'No Onion/Garlic',
    calories: '620 kcal',
    macros: 'P: 19g • C: 72g • F: 16g',
    image: FOOD_IMAGES.jainThali,
    items: ['Shahi Gatta Curry', 'Panchmel Dal', 'Basmati Rice', 'Ghee Phulkas', 'Fresh Curd', 'Papad & Rasgulla']
  },
  {
    id: 'fitness',
    title: 'High-Protein Fitness Bowl',
    tag: 'High Protein',
    calories: '580 kcal',
    macros: 'P: 38g • C: 52g • F: 12g',
    image: FOOD_IMAGES.fitnessThali,
    items: ['Grilled Herb Paneer', 'Chickpea Sprout Salad', 'Soya Bhurji', '2 Multigrain Rotis', 'Lemon Dressing']
  }
];

export const WEEKLY_MENU = {
  Monday: {
    Breakfast: {
      time: '07:30 AM - 09:30 AM',
      items: ['Aloo Paratha with Butter', 'Mint Chutney', 'Curd', 'Sprouts / Boiled Eggs', 'Masala Chai & Coffee'],
      calories: '520 kcal',
      macros: 'P: 16g • C: 68g • F: 18g',
      image: FOOD_IMAGES.dosa
    },
    Lunch: {
      time: '12:30 PM - 02:30 PM',
      items: ['Paneer Butter Masala', 'Dal Tadka', 'Jeera Rice', 'Butter Roti', 'Boondi Raita', 'Gulab Jamun'],
      calories: '760 kcal',
      macros: 'P: 28g • C: 84g • F: 26g',
      special: true,
      image: FOOD_IMAGES.royalThali
    },
    Snacks: {
      time: '05:00 PM - 06:15 PM',
      items: ['Veg Samosa', 'Tamarind Chutney', 'Ginger Chai', 'Biscuits'],
      calories: '340 kcal',
      macros: 'P: 6g • C: 44g • F: 14g',
      image: FOOD_IMAGES.regularThali
    },
    Dinner: {
      time: '08:00 PM - 10:00 PM',
      items: ['Sev Tamatar', 'Moong Dal Khichdi', 'Kadhi Pakora', 'Ghee Chapati', 'Fruit Custard'],
      calories: '680 kcal',
      macros: 'P: 22g • C: 78g • F: 20g',
      image: FOOD_IMAGES.dalTadka
    }
  },
  Tuesday: {
    Breakfast: {
      time: '07:30 AM - 09:30 AM',
      items: ['Idli & Medu Vada', 'Coconut Chutney', 'Tomato Rasam', 'Veg Upma', 'Filter Coffee'],
      calories: '480 kcal',
      macros: 'P: 14g • C: 62g • F: 12g',
      special: true,
      image: FOOD_IMAGES.dosa
    },
    Lunch: {
      time: '12:30 PM - 02:30 PM',
      items: ['Punjabi Rajma', 'Mix Veg', 'Steamed Rice', 'Phulkas', 'Kachumber Salad', 'Kheer'],
      calories: '740 kcal',
      macros: 'P: 26g • C: 88g • F: 22g',
      special: true,
      image: FOOD_IMAGES.regularThali
    },
    Snacks: {
      time: '05:00 PM - 06:15 PM',
      items: ['Indori Poha', 'Sev & Lemon', 'Cardamom Chai', 'Seasonal Fruit'],
      calories: '290 kcal',
      macros: 'P: 7g • C: 48g • F: 8g',
      image: FOOD_IMAGES.dosa
    },
    Dinner: {
      time: '08:00 PM - 10:00 PM',
      items: ['Matar Paneer', 'Chana Dal', 'Steamed Rice', 'Phulkas', 'Gajar Halwa'],
      calories: '690 kcal',
      macros: 'P: 24g • C: 74g • F: 22g',
      image: FOOD_IMAGES.paneerButter
    }
  },
  Wednesday: {
    Breakfast: {
      time: '07:30 AM - 09:30 AM',
      items: ['Puri Bhaji', 'Suji Halwa', 'Boiled Chickpeas', 'Cornflakes & Tea'],
      calories: '550 kcal',
      macros: 'P: 15g • C: 76g • F: 22g',
      image: FOOD_IMAGES.regularThali
    },
    Lunch: {
      time: '12:30 PM - 02:30 PM',
      items: ['Kashmiri Dum Aloo', 'Chana Dal Fry', 'Veg Pulao', 'Butter Naan', 'Raita', 'Rasgulla'],
      calories: '780 kcal',
      macros: 'P: 22g • C: 92g • F: 28g',
      special: true,
      image: FOOD_IMAGES.royalThali
    },
    Snacks: {
      time: '05:00 PM - 06:15 PM',
      items: ['Paneer Bread Pakora', 'Mint Dip', 'Masala Chai'],
      calories: '360 kcal',
      macros: 'P: 11g • C: 42g • F: 16g',
      image: FOOD_IMAGES.regularThali
    },
    Dinner: {
      time: '08:00 PM - 10:00 PM',
      items: ['Mushroom Do Pyaza', 'Dal Makhani', 'Jeera Rice', 'Tandoori Roti', 'Ice Cream Cup'],
      calories: '720 kcal',
      macros: 'P: 25g • C: 80g • F: 24g',
      special: true,
      image: FOOD_IMAGES.dalTadka
    }
  },
  Thursday: {
    Breakfast: {
      time: '07:30 AM - 09:30 AM',
      items: ['Methi Thepla', 'Curd', 'Poha', 'Sprouts & Banana', 'Ginger Chai'],
      calories: '460 kcal',
      macros: 'P: 13g • C: 64g • F: 14g',
      image: FOOD_IMAGES.dosa
    },
    Lunch: {
      time: '12:30 PM - 02:30 PM',
      items: ['Chole Bhature', 'Yellow Dal', 'Jeera Rice', 'Mint Raita', 'Hot Jalebi'],
      calories: '820 kcal',
      macros: 'P: 24g • C: 104g • F: 32g',
      special: true,
      image: FOOD_IMAGES.choleBhature
    },
    Snacks: {
      time: '05:00 PM - 06:15 PM',
      items: ['Bhel Puri', 'Cardamom Tea', 'Coffee'],
      calories: '280 kcal',
      macros: 'P: 5g • C: 46g • F: 7g',
      image: FOOD_IMAGES.regularThali
    },
    Dinner: {
      time: '08:00 PM - 10:00 PM',
      items: ['Bhindi Masala', 'Arhar Dal', 'Steamed Rice', 'Tawa Roti', 'Fruit Custard'],
      calories: '640 kcal',
      macros: 'P: 18g • C: 78g • F: 18g',
      image: FOOD_IMAGES.regularThali
    }
  },
  Friday: {
    Breakfast: {
      time: '07:30 AM - 09:30 AM',
      items: ['Masala Dosa', 'Sambar', 'Coconut Chutney', 'Corn Salad', 'Filter Coffee'],
      calories: '510 kcal',
      macros: 'P: 12g • C: 72g • F: 16g',
      special: true,
      image: FOOD_IMAGES.dosa
    },
    Lunch: {
      time: '12:30 PM - 02:30 PM',
      items: ['Malai Kofta', 'Panchmel Dal', 'Hyderabadi Veg Biryani', 'Rumali Roti', 'Moong Dal Halwa'],
      calories: '810 kcal',
      macros: 'P: 26g • C: 98g • F: 32g',
      special: true,
      image: FOOD_IMAGES.biryani
    },
    Snacks: {
      time: '05:00 PM - 06:15 PM',
      items: ['Veg Cutlet', 'Mint Mayo', 'Ginger Chai'],
      calories: '310 kcal',
      macros: 'P: 6g • C: 42g • F: 12g',
      image: FOOD_IMAGES.regularThali
    },
    Dinner: {
      time: '08:00 PM - 10:00 PM',
      items: ['Veg Kolhapuri', 'Dal Fry', 'Jeera Rice', 'Tawa Roti', 'Badam Milk'],
      calories: '710 kcal',
      macros: 'P: 22g • C: 84g • F: 24g',
      image: FOOD_IMAGES.dalTadka
    }
  },
  Saturday: {
    Breakfast: {
      time: '08:00 AM - 10:00 AM',
      items: ['Grilled Sandwich', 'Hashbrowns / Boiled Eggs', 'Orange Juice', 'Chai'],
      calories: '490 kcal',
      macros: 'P: 14g • C: 64g • F: 18g',
      image: FOOD_IMAGES.regularThali
    },
    Lunch: {
      time: '12:30 PM - 02:30 PM',
      items: ['Kadai Paneer', 'Dal Palak', 'Lemon Rice', 'Butter Phulkas', 'Sweet Lassi'],
      calories: '750 kcal',
      macros: 'P: 27g • C: 86g • F: 26g',
      image: FOOD_IMAGES.royalThali
    },
    Snacks: {
      time: '05:00 PM - 06:15 PM',
      items: ['Aloo Tikki Chaat', 'Masala Chai'],
      calories: '380 kcal',
      macros: 'P: 7g • C: 54g • F: 14g',
      special: true,
      image: FOOD_IMAGES.regularThali
    },
    Dinner: {
      time: '08:00 PM - 10:00 PM',
      items: ['Mumbai Pav Bhaji', 'Veg Pulao', 'Gulab Jamun'],
      calories: '830 kcal',
      macros: 'P: 20g • C: 108g • F: 34g',
      special: true,
      image: FOOD_IMAGES.pavBhaji
    }
  },
  Sunday: {
    Breakfast: {
      time: '08:00 AM - 10:30 AM',
      items: ['Paneer Paratha', 'White Butter', 'Sweet Lassi', 'Fruit Salad', 'Chai'],
      calories: '580 kcal',
      macros: 'P: 20g • C: 74g • F: 24g',
      special: true,
      image: FOOD_IMAGES.dosa
    },
    Lunch: {
      time: '12:30 PM - 03:00 PM',
      items: ['Royal Dum Biryani', 'Paneer Tikka Masala', 'Garlic Naan', 'Raita', 'Rasmalai'],
      calories: '890 kcal',
      macros: 'P: 32g • C: 112g • F: 36g',
      special: true,
      image: FOOD_IMAGES.biryani
    },
    Snacks: {
      time: '05:00 PM - 06:30 PM',
      items: ['Steamed Veg Momos', 'Garlic Dip', 'Cold Coffee'],
      calories: '320 kcal',
      macros: 'P: 8g • C: 48g • F: 9g',
      image: FOOD_IMAGES.regularThali
    },
    Dinner: {
      time: '08:00 PM - 10:15 PM',
      items: ['Dal Makhani', 'Malai Soya Chaap', 'Jeera Pulao', 'Butter Roti', 'Brownie'],
      calories: '840 kcal',
      macros: 'P: 28g • C: 96g • F: 32g',
      special: true,
      image: FOOD_IMAGES.dalTadka
    }
  }
};

export const INITIAL_PASSES = [
  {
    id: '#LN-9142',
    mealType: 'Special Royal Lunch Thali',
    dietPreference: 'Regular Medium + Extra Butter Roti, Cold Lassi',
    date: '27 Nov 2026',
    timeSlot: '12:30 PM - 02:30 PM',
    generatedTime: '12:35 PM',
    counter: 'Counter 02 - Special Lunch',
    status: 'Active',
    beneficiary: 'Aryan Sharma (CS26-042)',
    hostel: 'Hostel Block A (Boys)',
    roomNo: 'A-312',
    calories: '760 kcal',
    image: FOOD_IMAGES.royalThali,
    items: ['Paneer Butter Masala', 'Dal Tadka', 'Jeera Basmati Rice', '4 Butter Rotis', 'Boondi Raita', 'Gulab Jamun'],
    qrValue: 'SMARTMESS-LN9142-CS26-042'
  },
  {
    id: '#LN-8831',
    mealType: 'Kashmiri Dum Aloo Thali',
    dietPreference: 'Regular Veg',
    date: '26 Nov 2026',
    timeSlot: '12:30 PM - 02:30 PM',
    generatedTime: '01:05 PM',
    counter: 'Counter 01 - Regular Lunch',
    status: 'Claimed',
    beneficiary: 'Aryan Sharma (CS26-042)',
    hostel: 'Hostel Block A (Boys)',
    roomNo: 'A-312',
    claimedAt: '01:14 PM at Counter 01',
    calories: '780 kcal',
    image: FOOD_IMAGES.regularThali,
    items: ['Kashmiri Dum Aloo', 'Chana Dal Fry', 'Veg Pulao', 'Butter Naan', 'Raita', 'Rasgulla'],
    qrValue: 'SMARTMESS-LN8831-CLAIMED'
  },
  {
    id: '#LN-7920',
    mealType: 'Punjabi Rajma Chawal Thali',
    dietPreference: 'No Onion/Garlic (Jain)',
    date: '25 Nov 2026',
    timeSlot: '12:30 PM - 02:30 PM',
    generatedTime: '12:40 PM',
    counter: 'Counter 03 - Quick Diet',
    status: 'Claimed',
    beneficiary: 'Aryan Sharma (CS26-042)',
    hostel: 'Hostel Block A (Boys)',
    roomNo: 'A-312',
    claimedAt: '12:52 PM at Counter 03',
    calories: '740 kcal',
    image: FOOD_IMAGES.jainThali,
    items: ['Punjabi Rajma', 'Mix Veg', 'Steamed Rice', 'Phulkas', 'Kachumber Salad', 'Kheer'],
    qrValue: 'SMARTMESS-LN7920-CLAIMED'
  },
  {
    id: '#LN-5401',
    mealType: 'High-Protein Fitness Bowl',
    dietPreference: 'Diet & Salads',
    date: '23 Nov 2026',
    timeSlot: '12:30 PM - 02:30 PM',
    generatedTime: '12:30 PM',
    counter: 'Counter 03 - Quick Diet',
    status: 'Skipped',
    beneficiary: 'Aryan Sharma (CS26-042)',
    hostel: 'Hostel Block A (Boys)',
    roomNo: 'A-312',
    reason: 'Mess Leave Applied (₹65 Rebate)',
    calories: '580 kcal',
    image: FOOD_IMAGES.fitnessThali,
    items: ['Grilled Herb Paneer', 'Chickpea Sprout Salad', 'Soya Bhurji', '2 Multigrain Rotis'],
    qrValue: 'SMARTMESS-LN5401-SKIPPED'
  }
];

export const INITIAL_POLL = {
  'Dum Biryani & Mirchi Salan': 184,
  'Pav Bhaji with Extra Butter': 142,
  'Chole Bhature & Sweet Lassi': 167
};

export const POLL_IMAGES = {
  'Dum Biryani & Mirchi Salan': FOOD_IMAGES.biryani,
  'Pav Bhaji with Extra Butter': FOOD_IMAGES.pavBhaji,
  'Chole Bhature & Sweet Lassi': FOOD_IMAGES.choleBhature
};

export const INITIAL_LEAVES = [
  {
    id: 'OFF-1092',
    dates: '2026-11-28 to 2026-11-30',
    meals: ['Breakfast', 'Lunch', 'Dinner'],
    totalMeals: 9,
    rebateAmount: 585,
    status: 'Approved',
    reason: 'Hackathon & Tech Fest'
  }
];

export const INITIAL_REVIEWS = [
  {
    id: 1,
    studentName: 'Tanya Verma',
    hostel: 'Kaveri Girls Hostel',
    rating: 5,
    meal: 'Friday Biryani Special',
    comment: 'Biryani and garlic raita were great today. Queue moved fast.',
    time: '2 hours ago',
    likes: 38,
    tags: ['Tasty', 'Fast Counter']
  },
  {
    id: 2,
    studentName: 'Rohan Mehra',
    hostel: 'Hostel Block B',
    rating: 4,
    meal: 'Paneer Butter Masala Lunch',
    comment: 'Paneer was soft and Gulab Jamun was warm. Please add extra salad bowls.',
    time: 'Yesterday',
    likes: 29,
    tags: ['Soft Rotis', 'Good Dessert']
  }
];

export const NOTICES = [
  {
    id: 1,
    title: 'Sunday Dinner Poll Open',
    date: 'Today, 10:00 AM',
    badge: 'Vote',
    content: 'Vote for this Sunday dinner special in the Weekly Menu tab.'
  },
  {
    id: 2,
    title: 'Monthly Hygiene Inspection Passed',
    date: '22 Nov 2026',
    badge: 'Grade A+',
    content: 'Kitchen hygiene score: 98.4%. Drinking water quality test passed.'
  }
];

export const INITIAL_SCANS = [
  {
    id: '#LN-9018',
    name: 'Rohan Sharma',
    roll: 'CS26-081',
    meal: 'Special Royal Lunch Thali',
    time: '12:48 PM'
  },
  {
    id: '#LN-8941',
    name: 'Priya Patel',
    roll: 'EC26-104',
    meal: 'Jain Satvik Thali',
    time: '12:45 PM'
  }
];
