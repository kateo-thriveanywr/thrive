import "../../../public/assets/css/flaticon-icon.css";

export default function SpecialtySelect() {
    return (
        <section className="w-screen py-12 px-4" style={{background: "#f5f5f5" }}>
            <div className="max-w-screen-xl mx-auto">
                <h2 className="head-text mb-6 text-center mb-6">Browse by <span className="curve-underline relative">Specialty</span></h2>
                <div className="text-base text-center mb-8"> 
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque feugiat ante id mauris sodales, vel tristique est luctus.
                    <br />
                    Ut egestas pretium justo, id tristique mi imperdiet vel.
                </div>
                    
                <div className="flex flex-wrap grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 lg:gap-4 mb-12 justify-center">
                    <Specialty name="Pregnancy" icon="flaticon-sperm-2" />
                    <Specialty name="Neurology" icon="flaticon-neurology" />
                    <Specialty name="Psychology" icon="flaticon-focus" />
                    <Specialty name="Pharmacy" icon="flaticon-drug" />
                    <Specialty name="Cardiology" icon="flaticon-heart" />
                    <Specialty name="Therapy" icon="flaticon-herbal" />
                    <Specialty name="X-ray" icon="flaticon-x-ray" />
                    <Specialty name="Nursing" icon="flaticon-feeder" />
                    <Specialty name="Surgery" icon="flaticon-surgery" />
                    <Specialty name="Gynecology" icon="flaticon-uterus" /> 
                </div>
                <div className="text-center mt-5">
                    <button type="button" className="login_btn max-w-80 uppercase font-bold py-6">View More Options<i className="fa-arrow-right fa-solid fs-14 ms-2"></i></button>
                </div>
            </div>
        </section>
    );
}

const Specialty = ({ name, icon }: { name: string, icon: string}) => {
    return (
        <div className="mr-3 mb-3 lg:w-full lg:mr-0 lg:mb-0">
            <div className="items-center bg-white border flex p-1 pr-6 rounded-full w-full">
                <div className="items-center text-white flex icon-box icon-box-lg justify-content-center mr-3 relative rounded-full p-3 px-4" style={{ background: "#7EBACA"}}> 
                    <i className={`text-2xl ${icon}`}></i> 
                </div> 
                <span className="text-base font-semibold">{name}</span> 
            </div>
        </div>
    )
}