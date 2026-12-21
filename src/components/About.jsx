const points = [
  ['ताजा उकळलेला', 'दूध, चहापत्ती आणि मसाले योग्य प्रमाणात, नीट उकळून.'],
  ['अस्सल मसाले', 'आलं आणि वेलचीचा खरा स्वाद आणि सुगंध.'],
  ['आपुलकीची सेवा', 'मित्र, कुटुंब आणि रोजच्या गप्पांसाठी हक्काची जागा.'],
]

export default function About() {
  return (
    <section id="about" className="bg-brown text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-extrabold text-gold">आमच्याबद्दल</h2>
          <p className="mt-5 text-xl leading-relaxed text-cream/85">
            पंढरपुरी चाय म्हणजे साधेपणा आणि आपुलकी. वारीच्या वाटेवर जसा प्रत्येकाचे स्वागत होते, तसेच आमच्याकडे येणाऱ्या प्रत्येकाचे स्वागत गरम चहाने आणि हसतमुखाने होते.
          </p>
        </div>
        <ul className="divide-y divide-gold/30">
          {points.map(([title, text]) => (
            <li key={title} className="py-4 transition-all hover:pl-3">
              <h3 className="text-2xl font-bold text-saffron">{title}</h3>
              <p className="text-cream/80">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
