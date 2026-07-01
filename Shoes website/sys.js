gsap.registerPlugin(ScrollTrigger,TextPlugin);

const tl = gsap.timeline({
    scrollTrigger:{
        trigger:".textss",pin:true
    },
    scrollTrigger:{
        scrub:1.5,
        start:"top top",
        end:"bottom bottom",
        trigger:"body",markers:true,
        snap: {
      snapTo: "labels", // so it goes to the nearest label
      duration: { min: 0.2, max: 3 }, // max n min durations
      delay: 2, // delay before snapping kicks in**important weak spot
    }
    }
});
  const text3 = document.querySelector(".text-block>h2");
  const text1 = document.querySelector(".pg3>h2");
  const text4 = document.querySelector(".pg4>h3");

// original (0,0)
tl.addLabel("p1")
tl.to(".contain",{xPercent:-85 , yPercent:"+=115",ease:"none"})//(-100,+80)
.addLabel('p2')
.to(text3,{text:"Crafted For Motion",ease:'none'})
.addLabel('p3.3')
.to(".contain",{ yPercent:"+=105",xPercent:"+=160",ease:"none"})//(0,165)
.to(text1,{text:"Soles with Soul",ease:'none'})
.addLabel('p3')
.to(".contain",{xPercent:-5, yPercent:"+=40",ease:"none"})
.addLabel('p4')
.to(".contain",{ yPercent:"+=75",ease:"none"})
.to(text4,{text:"Secure Your Pair",ease:"none"})


