export default function Team() {
    const team = [
        {
            name: "Brandon Rochon",
            pic: "/assets/img/about/brandons-headshot.jpeg",
            desc: "Brandon is the Chief Creative Officer at Notorious 111 and the Founder of The Fluent Group in Los Angeles. A master at turning cultural insights into brand stories, he leads with Notorious 111's signature \"Vision + Vibe\" approach to building authentic, resonant brand worlds. Through The Fluent Group, he helps brands speak the language of culture with fluency and impact. Brandon's zero-ego, impact-driven philosophy inspires teams and clients alike, blending creativity and strategy into work that leaves a lasting mark on both business and culture."
        },
        {
            name: "Chris O'Dell",
            pic: "/assets/img/about/codell-headshot.jpg",
            desc: "Chris currently serves as the President and co-owner of Xander e-Solutions, a web development firm based in Kansas City, Missouri. Chris has overseen numerous successful projects, including those for Jiffy Lube International, Shell Oil, the Kansas City Missouri Police Department, and the Kansas City National Security Campus."
        },
        {
            name: "Lewis Sheats",
            pic: "/assets/img/about/sheats-headshot.jpg",
            desc: "Lewis is the Executive Director for the Chaifetz Center for Entrepreneurship at Saint Louis University. He has mentored Kate in the art of business ever since they met a few years ago."
        },
        {
            name: "Libby Brown",
            pic: "/assets/img/about/libby-headshot.jpg",
            desc: "Libby is a seasoned marketing research leader with over two decades of experience. Libby brings deep expertise in quantitative methodologies and a passion for uncovering consumer insights and helping clients make smart, strategic decisions through data."
        },
        {
            name: "Dan Ramirez",
            pic: "/assets/img/about/dr-headshot.jpg",
            desc: "Dan Ramirez is A financial advisor to this project. Dan is a Portfolio Manager at Citadel focused on the technology sector. He has extensive prior experience in public and private investing as a Partner at Whale Rock Capital Partners."
        }
    ];
    return (
        <section className="mb-10 py-20" style={{ background: "rgb(245, 245, 245)"}}>
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Our <span className="curve-underline relative">Mentors</span></h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Thrive Everywhere also has the support of many mentors, and we would like to acknowledge that we would not be here today without their support.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {team.map((member, idx) => 
                        <div key={idx} className="rounded-xl border bg-card text-card-foreground shadow overflow-hidden border-border hover:shadow-lg transition-shadow duration-300">
                            <div className="p-0">
                                <div className="relative aspect-square overflow-hidden">
                                    <img src={member.pic} alt={`Bio pic of ${member.name}`} className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div>
                                        <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{member.desc}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}