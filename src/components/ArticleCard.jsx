import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ArticleCard({ img, category, title, date }) {
  return (
    <Card className="group cursor-pointer border-0 shadow-xl outline-none p-6 ring-0 bg-transparent flex flex-col space-y-4 transition-all duration-300 hover:-translate-y-1">
      {" "}
      <CardHeader className="p-0 overflow-hidden rounded-2xl aspect-video relative">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </CardHeader>
      <CardContent className="p-0 flex flex-col space-y-3">
        <Badge
          variant="secondary"
          className="w-fit bg-[#f2f2f2] text-[#555] text-[10px] font-bold uppercase tracking-widest rounded-md px-2 border-none py-0.5"
        >
          {category}
        </Badge>

        <h3 className="text-[19px] font-bold text-[#1a1a1a] leading-[1.2] group-hover:underline underline-offset-4 decoration-gray-300 line-clamp-2">
          {title}
        </h3>

        <div className="flex items-center justify-between pt-1">
          <span className="text-[12px] text-gray-400 font-medium italic">
            {date}
          </span>
          <span className="text-[13px] font-extrabold text-black group-hover:text-orange-600 transition-colors">
            Read story
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
