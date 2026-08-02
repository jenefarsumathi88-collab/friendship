document.addEventListener("DOMContentLoaded", function(){

    // Smooth reveal animation while scrolling
    const sections = document.querySelectorAll("section, .card, .letter, .gallery img");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },{
        threshold:0.2
    });


    sections.forEach(item=>{

        item.style.opacity="0";
        item.style.transform="translateY(50px)";
        item.style.transition="1s ease";

        observer.observe(item);

    });



    // Create floating hearts continuously

    function createHeart(){

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.bottom="-20px";
        heart.style.fontSize=(Math.random()*20+20)+"px";
        heart.style.opacity=Math.random();
        heart.style.zIndex="999";
        heart.style.pointerEvents="none";

        document.body.appendChild(heart);


        let duration=Math.random()*5+5;


        heart.animate(
            [
                {
                    transform:"translateY(0) rotate(0deg)"
                },
                {
                    transform:`translateY(-110vh) rotate(360deg)`
                }
            ],
            {
                duration:duration*1000,
                easing:"linear"
            }
        );


        setTimeout(()=>{
            heart.remove();
        },duration*1000);

    }


    setInterval(createHeart,800);



});



// Final button message

function showMessage(){

    alert(
        "❤️ Happy Friendship Day Arima ❤️\n\n" +
        "Thank you for being a beautiful part of my life.\n" +
        "Our friendship will always be special ✨"
    );

}