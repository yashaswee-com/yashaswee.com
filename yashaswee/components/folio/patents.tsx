// import { Code } from "@/components/icons";

// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
// } from "@/components/ui/card";
// import { PATENT, Patent } from "@/data/achievements";
// import { CldImageWrapper } from "@/components/ui/cld-image";

// interface PatentsProps {
//   patents?: Patent[];
// }

// const Patents = ({ patents = PATENT }: PatentsProps) => {
//   return (
//     <section className="py-8">
//       <div className="container">
//         <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
//           {/* <h2 className="text-4xl font-medium md:text-5xl">{heading}</h2>
//           <p className="text-muted-foreground">{description}</p> */}

//           <div className="mt-10 grid grid-cols-1 place-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
//             {patents.map((patent) => (
//               <Card key={patent.id} className="py-0">
//                 <CardHeader className="pb-1 pt-6">
//                   <Code className="size-4" strokeWidth={1} />
//                 </CardHeader>
//                 <CardContent className="text-left">
//                   <h2 className="mb-1 text-lg font-semibold">{patent.title}</h2>
//                   <span>{`#${patent.number}`}</span>
//                   <p className="leading-snug text-muted-foreground">
//                     {patent.description}
//                   </p>
//                 </CardContent>
//                 <CardFooter className="justify-end pr-0 pb-0">
//                   <CldImageWrapper
//                     className="h-40 w-full rounded-tl-md object-cover object-top"
//                     src={patent.image}
//                     alt={patent.title}
//                     preset="medium"
//                     width={300}
//                     height={160}
//                   />
//                 </CardFooter>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export { Patents };
