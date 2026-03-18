import aboutImg from "../assets/images/about.png";

export default function AboutUs() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-12 bg-info p-3 rounded">
          <h3 className="">About Us</h3>
        </div>
      </div>
      <div className="row align-items-center">
        <div className="col-md-7">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur
          cumque nobis dignissimos doloremque nesciunt debitis dolores beatae?
          Vero quae pariatur explicabo cupiditate fugiat ratione similique
          aliquam maxime, laudantium quidem praesentium ex ad atque reiciendis
          tenetur enim, quos perspiciatis! Dolor similique suscipit itaque cum
          optio distinctio autem culpa quaerat iure adipisci vero molestiae sed
          numquam, dolorem totam magni ipsa quibusdam hic expedita. Laborum unde
          voluptas neque perferendis! Ducimus mollitia architecto sequi suscipit
          harum hic aliquid laboriosam quibusdam consequuntur, error veniam
          porro quasi nulla minus numquam corporis atque saepe pariatur!
          Corrupti vitae explicabo enim voluptatem hic consectetur quidem? Modi
          sint fuga voluptatibus.
        </div>
        <div className="col-md-5 text-center">
          <img src={aboutImg} alt="about" className="img-fluid about-img"/>
        </div>
      </div>
    </div>
  );
}
