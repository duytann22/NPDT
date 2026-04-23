export default function ResetFilter({ setParams }) {

  const handleReset = () => {

    setParams({
      page:1,
      name:"",
      cat_id:"",
      brand_id:"",
      min:0,
      max:0
    });

  };

  return (

    <button onClick={handleReset}>
      Reset Filter
    </button>

  );

}