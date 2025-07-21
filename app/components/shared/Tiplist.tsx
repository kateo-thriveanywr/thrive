import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Tooltip } from "@/components/ui/tooltip";
import { TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipContent } from "@/components/ui/tooltip";

interface TipListProps {
    list: Array<string>;
    name: string;
}

export default function Tiplist({ list, name }: TipListProps) {
    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline" className="mr-1">
                        {name} ({list.length})
                    </Button>
                </TooltipTrigger>
                {list.length > 0 && (
                    <TooltipContent>
                        {list?.map((item: string, i: number) => (
                            <p key={i}>{item}</p>
                        ))}
                    </TooltipContent>
                )}
            </Tooltip>
        </TooltipProvider>
    );
}



