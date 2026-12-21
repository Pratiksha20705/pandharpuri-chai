// दुकानाची माहिती येथे बदला. खालील सर्व माहिती नमुना (placeholder) आहे.
export const shop = {
  name: 'पंढरपुरी चाय',
  pricesConfirmed: false, // menuData.js मधील खऱ्या किंमती भरल्यावर true करा
  phone: '9834097919', // दाखवायचा नंबर
  phoneDial: '+919834097919',
  whatsapp: '919834097919', // देश कोडसह फक्त अंक
  address: 'दुकानाचा पत्ता येथे लिहा, पंढरपूर, महाराष्ट्र',
  mapQuery: '', // उदा. दुकानाचे Google Maps वरील नाव व पत्ता. रिकामे असल्यास placeholder दिसतो
  instagram: '', // उदा. https://www.instagram.com/your_page
  hours: [
    ['सोमवार ते शनिवार', 'सकाळी ६:०० ते रात्री १०:००'],
    ['रविवार', 'सकाळी ७:०० ते रात्री १०:००'],
  ],
}

export const telLink = `tel:${shop.phoneDial}`
export const whatsappLink = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent('नमस्कार! मला पंढरपुरी चाय बद्दल अधिक माहिती हवी आहे.')}`
