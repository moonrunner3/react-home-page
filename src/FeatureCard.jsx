function FeatureCard({title, discription}) {
    return(
         <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-500">

      <h2 className="text-xl font-bold text-blue-600 mb-3">
        {title}
      </h2>

      <p className="text-gray-600 ">
        {discription}
      </p>

    </div>
    );

}
export default FeatureCard;