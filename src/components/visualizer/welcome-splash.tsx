import { Logo } from "@/components/icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface WelcomeSplashProps {
  message?: string;
}

const WelcomeSplash: React.FC<WelcomeSplashProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-secondary/30">
        <Card className="w-full max-w-md shadow-lg">
            <CardHeader className="items-center">
                <div className="p-4 rounded-full bg-primary/10">
                    <Logo className="w-12 h-12 text-primary" />
                </div>
                <CardTitle className="font-headline mt-4">Welcome to JavaVis</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    {message || "Write some Java code in the editor, then click 'Run' to see a visual analysis of your algorithms."}
                </p>
                <div className="mt-6 text-left text-xs text-muted-foreground space-y-2 bg-muted/50 p-4 rounded-lg">
                    <p><span className="font-bold">Supported Algorithms:</span> Bubble Sort, Factorial (Recursion), Fibonacci (Recursion)</p>
                    <p><span className="font-bold">Coming Soon:</span> Error Flow Visualization, and more!</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
};

export default WelcomeSplash;
