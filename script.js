*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  scroll-behavior:smooth;
}

:root{
  --bg:#080811;
  --card:#141421;
  --purple:#a855f7;
  --light:#d8b4fe;
  --text:#fff;
  --muted:#aaaabc;
}

body{
  background:var(--bg);
  color:var(--text);
  font-family:Arial,sans-ser

.reveal{
  opacity:0;
  transform:translateY(30px);
  transition:.8s;
}

.reveal.show{
  opacity:1;
  transform:translateY(0);
}

@media(max-width:800px){

  .hero{
    flex-direction:column-reverse;
    text-align:center;
    padding:60px 7%;
  }

  

  .profile-box{
    width:50px;
    height:50px;
  }

  .grid{
    grid-template-columns:1fr;
  }

  .menu{
    display:block;
  }

  nav{
    display:none;
    position:absolute;
    top:65px;
    left:0;
    width:100%;
    background:#10101b;
    padding:20px;
    flex-direction:column;
    gap:18px;
  }

  nav.active{
    display:flex;
  }

  section{
    padding:65px 7%;
  }
}
.card{
  background:var(--card);
  border:1px solid #302a42;
  border-radius:12px;
  overflow:hidden;
  transition:.35s;
}

.card:hover{
  transform:translateY(-8px);
  border-color:var(--purple);
  box-shadow:0 10px 30px #a855f722;
}

.card-content{
  padding:23px;
}

.card h3{
  color:var(--light);
  margin-bottom:12px;
}

.card p{
  color:var(--muted);
  font-size:14px;
  line-height:1.7;
}

.skill{
  background:var(--card);
  border:1px solid #302a42;
  padding:20px;
  text-align:center;
  border-radius:9px;
  transition:.3s;
}

.skill:hover{
  border-color:var(--purple);
  color:var(--light);
  transform:translateY(-5px);
}

.project-img{
  width:100%;
  height:170px;
  object-fit:cover;
  display:block;
}

.project-link{
  display:inline-block;
  color:var(--light);
  margin-top:15px;
  text-decoration:none;
}

.project-link:hover{
  color:white;
}

.contact{
  text-align:center;
}

.contact p{
  color:var(--muted);
  margin:15px;
}

.social{
  margin-top:20px;
}

.social a{
  display:inline-block;
  margin:7px;
  color:var(--light);
  text-decoration:none;
  border:1px solid #423052;
  padding:10px 17px;
  border-radius:7px;
}

footer{
  padding:25px;
  text-align:center;
  color:#888;
  border-top:1px solid #29243b;
  font-size:14px;
}
.hero h1 span{
  color:var(--purple);
}

.typing{
  font-size:25px;
  color:var(--light);
  min-height:38px;
}

.hero p{
  color:var(--muted);
  line-height:1.8;
  margin:22px 0;
}

.btn{
  display:inline-block;
  padding:13px 22px;
  background:var(--purple);
  border:1px solid var(--purple);
  color:white;
  text-decoration:none;
  border-radius:8px;
  margin:5px 5px 5px 0;
  transition:.3s;
}
if;
    overflow-x: hidden;
}

header{
  position:sticky;
  top:0;
  z-index:100;
  padding:18px 8%;
  display:flex;
  align-items:center;
  justify-content:space-between;
  background:#080811ee;
  border-bottom:1px solid #29243b;
  backdrop-filter:blur(15px);
}

.logo{
  font-size:24px;
  font-weight:bold;
  color:var(--purple);
}

nav{
  display:flex;
  gap:22px;
}

nav a{
  color:white;
  text-decoration:none;
  font-size:14px;
  transition:.3s;
}

nav a:hover{
  color:var(--purple);
}

.menu{
  display:none;
  background:none;
  color:white;
  border:0;
  font-size:27px;
}

.hero{
  min-height:90vh;
  padding:75px 10%;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:40px;
  background:radial-gradient(
    circle at 80% 40%,
    #8626ba30,transparent 45%
  );
}

.hero-text{
  max-width:400px;
}

.tag{
  color:var(--light);
  letter-spacing:3px;
  font-size:13px;
}

.hero h1{
  font-size:clamp(42px,8vw,75px);
  margin:18px 0;
}

.btn:hover{
  background:transparent;
  box-shadow:0 0 20px #a855f755;
}

.profile-box{
  width:260px;
  height:260px;
  flex-shrink:0;
  padding:7px;
  border-radius:50%;
  background:linear-gradient(
    135deg,#a855f7,#5413a1,#e9d5ff
  );
  box-shadow:0 0 45px #a855f755;
  animation:float 4s ease-in-out infinite;
}

.profile-box img{
  width:100%;
  height:100%;
  object-fit:cover;
  border-radius:50%;
  border:5px solid var(--bg);
}

@keyframes float{
  50%{transform:translateY(-15px);}
}

section{
  padding:80px 10%;
}

.title{
  font-size:35px;
  text-align:center;
  margin-bottom:40px;
}

.title span{
  color:var(--purple);
}

.about,.skills,.contact{
  background:#10101b;
}

.about p{
  max-width:750px;
  margin:auto;
  text-align:center;
  color:var(--muted);
  line-height:2;
}

.grid{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:20px;
}

.profile-glow {
    width: 320px;
    height: 320px;
    margin: 50px auto;
    border-radius: 50%;
    position: relative;
    isolation: isolate;
}

/* Moving RGB Border */
.profile-glow::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: conic-gradient(
        #ff00ff,
        #ffffff,
        #00ffff,
        #6200ff,
        #ff00ff
    );

    -webkit-mask: radial-gradient(
        farthest-side,
        transparent calc(100% - 9px),
        #fff calc(100% - 8px)
    );

    mask: radial-gradient(
        farthest-side,
        transparent calc(100% - 9px),
        #fff calc(100% - 8px)
    );

    animation: rotateLight 3s linear infinite;
    z-index: 2;
}

/* Outside Neon Aura */
.profile-glow::after {
    content: "";
    position: absolute;
    inset: -0px;
    border-radius: 50%;
    background: conic-gradient(
        #ff00ff,
        #ffffff,
        #00ffff,
        #6200ff,
        #ff00ff
    );
    filter: blur(25px);
    opacity: 0.65;
    animation: rotateLight 3s linear infinite;
    z-index: -1;
}

/* Profile Image */
.profile-glow img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    border: 6px solid #080711;
    position: relative;
    z-index: 1;
}

@keyframes rotateLight {
    to {
        transform: rotate(360deg);
    }
}


