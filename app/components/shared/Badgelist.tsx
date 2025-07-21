import { Badge } from "@/components/ui/badge";

interface BadgeListProps {
    list: Array<string>;
    name: string;
}

export default function Badgelist({ list, name }: BadgeListProps) {
    return (
        <div className="flex w-full flex-wrap gap-2 py-2">
            <h4 className="text-base-semibold text-dark-1">{name}</h4>
            {list?.map((item: string, i: number) => (
                <Badge variant="outline" key={i}>{item}</Badge>
            ))}
        </div>
    );
}



