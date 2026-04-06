"use client";
import { useState } from "react";

export default function Home() {
  return (
    <div style={styles.container}>

      {/* NAV */}
      <div style={styles.nav}>
        <div></div> {/* EMPTY LEFT (removed name) */}
        <div style={styles.navLinks}>
          {["about","research","isl","gallery","deaflit","contact"].map(i => (
            <a key={i} href={`#${i}`} style={styles.link}>{i.toUpperCase()}</a>
          ))}
        </div>
      </div>

      {/* HERO */}
      <div style={styles.hero}>
        <img src="/profile.jpg" style={styles.profile} />

        <div>
          <h1 style={styles.h1}>Shruti Deshmukh</h1>

          <p style={styles.heroSub}>
            PhD Researcher • Deaf Literature • ISL • Digital Humanities
          </p>

          <p style={styles.heroText}>
            Exploring how visual language reshapes literature, authorship,
            and access through Deaf cultural expression and digital systems.
          </p>

          <button style={styles.primaryBtn}>Download CV</button>
        </div>
      </div>

      {/* ABOUT */}
      <section style={styles.about} id="about">
        <h2 style={{...styles.h2, color:"#0f172a"}}>About</h2>
        <p style={styles.text}>
          My work explores Deaf literature, Indian Sign Language, and digital
          humanities. I focus on how visual language transforms literary form,
          access, and circulation.
        </p>
      </section>

      {/* RESEARCH */}
      <section style={styles.researchSection} id="research">
        <div style={styles.overlay}></div>

        <div style={styles.researchContent}>
          <h2 style={{...styles.h2, color:"#ffffff"}}>Research</h2>

          <div style={styles.grid}>
            <div style={styles.cardGlass}>
              <h3>PhD Project</h3>
              <p>
                Deaf literature in India: representation, ISL standardisation,
                and access.
              </p>
            </div>

            <div style={styles.cardGlass}>
              <h3>Areas</h3>
              <p>
                Deaf Studies • ISL • Digital Humanities • Accessibility
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ISL */}
      <section style={{...styles.section, background:"#eef2ff"}} id="isl">
        <h2 style={{...styles.h2, color:"#1e293b"}}>ISL Storytelling</h2>

        <iframe
          width="100%"
          height="400"
          src="https://www.youtube.com/embed/TAfeQ8YIFp8"
        />
      </section>

      {/* VISUALS */}
      <section style={{...styles.section, background:"#f1f5f9"}} id="gallery">
        <h2 style={{...styles.h2, color:"#1e293b"}}>Research Visuals</h2>

        <div style={styles.carousel}>
          {[1,2,3,4,5,6].map(i => (
            <img key={i} src={`/visual${i}.jpg`} style={styles.visualCard}/>
          ))}
        </div>
      </section>

      {/* DEAF LITERATURE */}
      <DeafLiterature />

      {/* CONTACT */}
      <section style={styles.section} id="contact">
        <h2 style={styles.h2}>Contact</h2>
        <p style={styles.text}>shrutideshmukh2118@gmail.com</p>
      </section>

      <div style={styles.footer}>© 2026 Shruti Deshmukh</div>
    </div>
  );
}

/* ---------------- DEAF LIT ---------------- */

function DeafLiterature(){
  const [filter,setFilter]=useState("All");

  const books=[
    {title:"Seeing Voices",img:"/book1.jpg",genre:"Theory"},
    {title:"Mask of Benevolence",img:"/book2.jpg",genre:"Politics"},
    {title:"Deaf in America",img:"/book3.jpg",genre:"Culture"},
    {title:"Understanding Deaf Culture",img:"/book4.jpg",genre:"Theory"},
    {title:"Open Your Eyes",img:"/book5.jpg",genre:"Politics"},
    {title:"Signing the Body Poetic",img:"/book6.jpg",genre:"Performance"},
    {title:"Deaf Gain",img:"/book7.jpg",genre:"Theory"},
    {title:"Inside Deaf Culture",img:"/book8.jpg",genre:"Culture"},
    {title:"Journey into Deaf World",img:"/book9.jpg",genre:"Culture"},
    {title:"Literacy and Deafness",img:"/book10.jpg",genre:"Theory"}
  ];

  const filtered = filter==="All"?books:books.filter(b=>b.genre===filter);

  return(
    <section style={{...styles.section, background:"#fdf2f8"}} id="deaflit">

      <h2 style={{...styles.h2, color:"#1e293b"}}>Deaf Literature</h2>

      <div style={styles.filters}>
        {["All","Theory","Politics","Culture"].map(g=>(
          <button key={g} onClick={()=>setFilter(g)} style={styles.filterBtn}>
            {g}
          </button>
        ))}
      </div>

      <div style={styles.carousel}>
        {filtered.map((b,i)=>(
          <div key={i} style={styles.bookCard}>

            <div style={styles.bookWrap}>
              <img src={b.img} style={styles.bookImg}/>

              <div style={styles.bookOverlay}>
                <span>View</span>
              </div>
            </div>

            <p style={styles.bookTitle}>{b.title}</p>
          </div>
        ))}
      </div>

    </section>
  )
}

/* ---------------- STYLES ---------------- */

const styles = {

container:{fontFamily:"Inter, sans-serif",maxWidth:"1100px",margin:"0 auto"},

nav:{display:"flex",justifyContent:"space-between",padding:"20px",background:"#fff",position:"sticky",top:0},

navLinks:{display:"flex",gap:"20px"},

link:{textDecoration:"none",color:"#475569"},

hero:{display:"flex",gap:"40px",padding:"100px 20px",alignItems:"center"},

profile:{width:"200px",height:"200px",borderRadius:"50%",objectFit:"cover"},

h1:{fontSize:"56px",fontWeight:"700"},

heroSub:{color:"#6366f1"},

heroText:{marginTop:"10px",maxWidth:"500px"},

primaryBtn:{marginTop:"20px",padding:"10px 20px",background:"#6366f1",color:"#fff",border:"none",borderRadius:"8px"},

about:{padding:"80px 20px",background:"linear-gradient(135deg,#ffffff,#eef2ff)"},

researchSection:{
  position:"relative",
  padding:"100px 20px",
  backgroundImage:"url('/research-bg.jpg')",
  backgroundSize:"cover"
},

overlay:{
  position:"absolute",
  inset:0,
  background:"rgba(0,0,0,0.6)"
},

researchContent:{position:"relative",zIndex:2},

grid:{display:"flex",gap:"20px"},

cardGlass:{
  background:"rgba(255,255,255,0.1)",
  backdropFilter:"blur(10px)",
  padding:"20px",
  borderRadius:"12px",
  color:"#fff"
},

section:{padding:"80px 20px"},

h2:{fontSize:"32px",marginBottom:"20px"},

text:{color:"#475569"},

/* VISUAL FIX */
carousel:{
  display:"flex",
  gap:"20px",
  overflowX:"auto"
},

visualCard:{
  minWidth:"250px",
  height:"180px",
  objectFit:"cover",
  borderRadius:"10px"
},

/* FILTER FIX */
filters:{display:"flex",gap:"10px",marginBottom:"20px"},

filterBtn:{
  padding:"6px 12px",
  background:"#1e293b",
  color:"#ffffff",
  border:"none",
  borderRadius:"6px",
  cursor:"pointer"
},

/* BOOK FIX */
bookCard:{minWidth:"160px"},

bookWrap:{position:"relative"},

bookImg:{
  width:"100%",
  height:"220px",
  objectFit:"cover",
  borderRadius:"10px"
},

bookOverlay:{
  position:"absolute",
  inset:0,
  background:"rgba(0,0,0,0.6)",
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  opacity:0,
  transition:"0.3s"
},

bookTitle:{
  fontSize:"14px",
  marginTop:"8px",
  color:"#1e293b",
  fontWeight:"600"
},

footer:{textAlign:"center",padding:"40px",color:"#64748b"}

};