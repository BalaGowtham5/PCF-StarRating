import {IInputs, IOutputs} from "./generated/ManifestTypes";

export class StarRating implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _notifyOutputChanged: () => void;
    private _container: HTMLDivElement;
    private _stars: HTMLSpanElement[] = [];
    private _currentRating = 0; 

    // FIXED: Added comment to satisfy linter
    constructor() {
        // Empty constructor
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._notifyOutputChanged = notifyOutputChanged;
        this._container = container;
        this._container.style.display = "flex"; 

        for (let i = 1; i <= 5; i++) {
            const star = document.createElement("span");
            star.classList.add("star-icon");
            star.innerHTML = "★"; 
            star.id = i.toString();
            
            star.addEventListener("click", () => {
                this._currentRating = i;
                this.renderStars();
                this._notifyOutputChanged(); 
            });
            
            this._container.appendChild(star);
            this._stars.push(star);
        }
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._currentRating = context.parameters.ratingValue.raw || 0;
        this.renderStars();
    }

    private renderStars(): void {
        this._stars.forEach((star, index) => {
            star.style.color = index < this._currentRating ? "#FFD700" : "#cccccc"; 
        });
    }

    public getOutputs(): IOutputs {
        return { ratingValue: this._currentRating };
    }

    // FIXED: Added comment to satisfy linter
    public destroy(): void { 
        // Cleanup code
    }
}