// सर्व मेनू येथे. किंमत (₹), नाव, वर्णन बदला. id बदलू नका / पुन्हा वापरू नका.
export const categories = ['स्पेशल चहा', 'रेग्युलर चहा', 'कॉफी', 'थंड पेये', 'नाश्ता']

const item = (category, id, name, price, image, desc) => ({ category, id, name, price, image: `images/${image}.svg`, desc })
const [special, regular, coffee, cold, snack] = categories

export const menuItems = [
  item(special, 'masala', 'पंढरपुरी मसाला चहा', 20, 'masala', 'घरगुती मसाल्याचा कडक स्वाद.'),
  item(special, 'adrak', 'आलं चहा', 15, 'adrak', 'ताज्या आल्याची झणझणीत चव.'),
  item(special, 'elaichi', 'वेलची चहा', 15, 'elaichi', 'वेलचीचा मंद, गोड सुगंध.'),
  item(special, 'gul', 'गुळाचा चहा', 20, 'gul', 'साखरेऐवजी गुळाचा खमंग गोडवा.'),
  item(regular, 'cutting', 'कटिंग चहा', 10, 'adrak', 'झटपट तरतरीसाठी अर्धा ग्लास.'),
  item(regular, 'full', 'फुल चहा', 15, 'masala', 'भरलेला ग्लास, निवांत गप्पांसाठी.'),
  item(regular, 'black', 'कोरा चहा', 10, 'gul', 'दुधाशिवाय, हलका आणि ताजा.'),
  item(coffee, 'hot-coffee', 'गरम कॉफी', 25, 'coffee', 'दुधाची फेसाळ कॉफी.'),
  item(coffee, 'black-coffee', 'ब्लॅक कॉफी', 20, 'coffee', 'कडक आणि साधी.'),
  item(cold, 'cold-coffee', 'कोल्ड कॉफी', 50, 'coldcoffee', 'थंडगार, गोड आणि घट्ट.'),
  item(cold, 'lemon', 'लिंबू सरबत', 20, 'lemon', 'आंबट-गोड, लगेच ताजेतवाने.'),
  item(cold, 'taak', 'मसाला ताक', 20, 'taak', 'जिरे आणि कोथिंबिरीचा स्वाद.'),
  item(snack, 'poha', 'कांदा पोहे', 25, 'poha', 'शेंगदाणे, कोथिंबीर आणि लिंबू.'),
  item(snack, 'upma', 'उपमा', 25, 'upma', 'कढीपत्त्याच्या फोडणीचा गरम उपमा.'),
  item(snack, 'bun', 'बन मस्का', 30, 'bun', 'मऊ बन आणि भरपूर लोणी.'),
]
