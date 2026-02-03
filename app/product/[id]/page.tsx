import { getProduct } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <div className="container mx-auto py-8 px-4">
      <Button asChild variant="outline" className="mb-8">
        <Link href="/">← Back to Home</Link>
      </Button>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        <div className="flex items-center justify-center bg-white p-8 rounded-xl border h-fit">
          <Image
            src={product.image}
            alt={product.title}
            width={400}
            height={400}
            className="object-contain max-h-[500px] w-auto"
            priority
          />
        </div>
        
        <div className="flex flex-col gap-6">
          <div>
            <span className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold mt-2">{product.title}</h1>
            <div className="flex items-center gap-4 mt-4">
               <div className="flex items-center gap-1">
                <span className="text-yellow-500">★</span>
                <span className="font-medium">{product.rating.rate}</span>
                <span className="text-muted-foreground text-sm">({product.rating.count} reviews)</span>
               </div>
            </div>
          </div>
          
          <div className="text-4xl font-bold text-primary">
            ${product.price}
          </div>
          
          <div className="prose max-w-none text-muted-foreground">
            <p>{product.description}</p>
          </div>
          
          <div className="flex gap-4 mt-auto">
            <Button size="lg" className="w-full md:w-auto">
              Add to Cart
            </Button>
            <Button size="lg" variant="secondary" className="w-full md:w-auto">
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
