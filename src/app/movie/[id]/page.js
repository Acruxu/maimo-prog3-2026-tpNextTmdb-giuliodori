import DetailContainer from "@/containers/DetailContainer";

const page = async ({ params }) => {
const {id} = await params;
return(
<DetailContainer id={id}/>
)
}


export default page;