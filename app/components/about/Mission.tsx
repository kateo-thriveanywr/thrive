export default function Mission() {
    return (
        <section className="mb-10 py-20" style={{ backgroundImage: "url('/assets/img/about/mission-bg2.jpg')", backgroundSize: "cover" }}>
            <div className="container px-4 md:px-6">
                <div className="max-w-3xl mx-auto text-center space-y-6 text-white drop-shadow-lg">
                    <h2 className="text-3xl md:text-4xl font-bold">Our Mission</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed italic">
                        We believe healthcare has become too corporate, often driven by management decisions that restrict clinicians&apos; ability to offer the best possible care. We want to change that. You are not just a number — you are a whole person deserving of personalized, thoughtful treatment.
                    </p>
                    <p className="text-lg text-muted-foreground leading-relaxed italic">
                        Through a direct payment model in private practice, we make it easier for you to receive optimal care tailored to your needs. Independent clinicians are empowered to focus entirely on delivering high-quality care without corporate constraints.
                    </p>
                </div>
            </div>
        </section>
    )
}