"use strict";
import * as React from "react";
import * as ReactDOM from "react-dom";
import powerbi from "powerbi-visuals-api";
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisual = powerbi.extensibility.visual.IVisual;
import DataView = powerbi.DataView;
import DataViewMetadataColumn = powerbi.DataViewMetadataColumn;
import { VisualSettings } from "./settings";
import VisualObjectInstance = powerbi.VisualObjectInstance;
import EnumerateVisualObjectInstancesOptions = powerbi.EnumerateVisualObjectInstancesOptions;
import VisualObjectInstanceEnumerationObject = powerbi.VisualObjectInstanceEnumerationObject;
import "./../style/visual.less";
import { segmentedBar, initialState } from "./SegmentedBar"

// standart imports
export class Visual implements IVisual {
    private target: HTMLElement;
    private reactRoot: React.ComponentElement<any, any>;
    private svgElement  : SVGElement;
    private settings: VisualSettings;
    private columnIndices: {};
    private spinnerElement: HTMLElement;
    


    constructor(options: VisualConstructorOptions) {
            this.target = options.element;
            
            const Heading = document.createElement('p')


            Heading.textContent = "Hello  🚩"
            Heading.className = "heading";

            this.spinnerElement = document.createElement('div');
    
            this.spinnerElement.className = 'spinner';
            this.spinnerElement.style.display = 'none';
            this.spinnerElement.style.display = 'block';


    const months = ["Jan", "Feb"];
    const buttonsArray = Array.from({ length: 100 }, () => {
        const button = document.createElement('button');
        button.textContent = months[0];
        button.className = 'custom-button';
        return button;
      });
  
      const buttonsContainer = document.createElement('div'); // Create a container element
  
      buttonsArray.forEach(item => buttonsContainer.appendChild(item))
  
      this.target.appendChild(Heading);
      this.target.appendChild(buttonsContainer); // Append the buttons container to the target element
      this.svgElement = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      this.svgElement.setAttribute("width", "400");
      this.svgElement.setAttribute("height", "400");
  
      this.target.appendChild(this.svgElement);
  
      this.drawCircles();
            
      const tableContainer = document.getElementById("tableContainer");
      const table = document.createElement('table');
            
          
            
            this.target.appendChild(Heading);
            //this.target.appendChild(table);
            this.target.appendChild(this.spinnerElement);

            
            this.columnIndices = {};
            for (let i = 1; i <= 15; i++) {
              const name = "c" + i;
              this.columnIndices[name] = 0;
            }
           



          }
    private clear() {
        segmentedBar.update(initialState);
    }

   public appendDateTime(targetElement) {
    const currentDate = new Date();
    const dateTimeString = currentDate.toLocaleString();
    targetElement.textContent += ' ' + dateTimeString;
  }
  
  private drawCircles() {
    const circleColors = ["yellow", "yellow", "yellow", "yellow", "yellow"];
    const radius = 30;
    const padding = 20;
    const centerY = 200;
    const startX = 40;

    for (let i = 0; i < circleColors.length; i++) {
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("cx", (startX + (radius + padding) * i).toString());
      circle.setAttribute("cy", centerY.toString());
      circle.setAttribute("r", radius.toString());
      circle.setAttribute("fill", circleColors[i]);



      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", (startX + (radius + padding) * i).toString());
      text.setAttribute("y", centerY.toString());
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "middle");
      text.textContent = "Text";

      circle.addEventListener("mouseover", () => {
        circle.setAttribute("fill", "red");
      });

      circle.addEventListener("mouseout", () => {
        circle.setAttribute("fill", circleColors[i]);
      });

      this.svgElement.appendChild(circle);
      this.svgElement.appendChild(text);

    }
  }


    public update(options: VisualUpdateOptions) {
        const tableHeader = document.createElement("thead");
        const headerRow = document.createElement("tr");
        headerRow.innerHTML = `
          <th>Activity ID</th>
          <th>Category</th>
          <th>Activity Name</th>
          <th>Status Name</th>
          <th>Start Date</th>
          <th>Finish Date</th>
          <th>Projected Start Date</th>
          <th>Projected Finish Date</th>
          <th>Owner</th>
          <th>Predecessors</th>
          <th>Successors</th>
          <th>Commentary</th>
          <th>Total Float</th>
          <th>Trend</th>
          <th>Last Reported End Date</th>
        `;
        tableHeader.appendChild(headerRow);
        table.appendChild(tableHeader);

        // Create the table body
        const tableBody = document.createElement("tbody");

        if (options.dataViews && options.dataViews[0]) {
            const dataView: DataView = options.dataViews[0];
            this.settings = <VisualSettings>VisualSettings.parse(dataView);
            const object = this.settings.circle;
            this.findColumns(options.dataViews[0].metadata.columns);
            let rows = options.dataViews[0].table.rows;

            let activityIDList: string[] = [];
            let categoryList: string[] = [];
            let activityNameList: string[] = [];
            let statusNameList: string[] = [];
            let startDateList: string[] = [];
            let finishDateList: string[] = [];
            let projectedStartDateList: string[] = [];
            let projectedFinishDateList: string[] = [];
            let ownerList: string[] = [];
            let predecessorsList: string[] = [];
            let successorsList: string[] = [];
            let commentaryList: string[] = [];
            let totalFloatList: string[] = [];
            let trendLists: string[] = [];
            let lastReportedEndDateList: string[] = [];
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];
                activityIDList[i] = `${(row[this.columnIndices['c1']])}`;

                // Populate categoryList
                categoryList[i] = `${row[this.columnIndices['c2']]}`;

                // Populate activityNameList
                activityNameList[i] = `${row[this.columnIndices['c3']]}`;

                // Populate statusNameList
                statusNameList[i] = `${row[this.columnIndices['c4']]}`;


                // Populate startDateList
                startDateList[i] = `${row[this.columnIndices['c5']]}`;

                // Populate finishDateList
                finishDateList[i] = `${row[this.columnIndices['c6']]}`;

                // Populate projectedStartDateList
                projectedStartDateList[i] = `${row[this.columnIndices['c7']]}`;

                // Populate projectedFinishDateList
                projectedFinishDateList[i] = `${row[this.columnIndices['c8']]}`;

                // Populate ownerList
                ownerList[i] = `${row[this.columnIndices['c9']]}`;

                // Populate predecessorsList
                predecessorsList[i] = `${row[this.columnIndices['c10']]}`;

                // Populate successorsList
                successorsList[i] = `${row[this.columnIndices['c11']]}`;

                // Populate commentaryList
                commentaryList[i] = `${row[this.columnIndices['c12']]}`;

                // Populate totalFloatList
                totalFloatList[i] = `${row[this.columnIndices['c13']]}`;

                // Populate trendLists
                trendLists[i] = `${row[this.columnIndices['c14']]}`;

                // Populate lastReportedEndDateList
                lastReportedEndDateList[i] = `${row[this.columnIndices['c15']]}`;

            } 
            // Populate the table rows with data
for (let i = 0; i < activityIDList.length; i++) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${activityIDList[i]}</td>
      <td>${categoryList[i]}</td>
      <td>${activityNameList[i]}</td>
      <td>${statusNameList[i]}</td>
      <td>${startDateList[i]}</td>
      <td>${finishDateList[i]}</td>
      <td>${projectedStartDateList[i]}</td>
      <td>${projectedFinishDateList[i]}</td>
      <td>${ownerList[i]}</td>
      <td>${predecessorsList[i]}</td>
      <td>${successorsList[i]}</td>
      <td>${commentaryList[i]}</td>
      <td>${totalFloatList[i]}</td>
      <td>${trendLists[i]}</td>
      <td>${lastReportedEndDateList[i]}</td>
    `;
    tableBody.appendChild(row);
  }
  

  
            


         


        } else {
            this.clear();
        }
        table.appendChild(tableBody);
  
        // Clear the existing content in the tableContainer
        tableContainer.innerHTML = "";
        
        // Append the table to the tableContainer
        tableContainer.appendChild(table);
    }

    private findColumns(columns: DataViewMetadataColumn[]) {
        //iterate over defined column names
        for (let name in this.columnIndices) {
            //now iterate over available columns, note that not all columns may be assigned a data field yet
            for (let j = 0; j < columns.length; j++) {
                //defining the role attribute of the current column, more info in the data view appendix
                let columnRoles = columns[j].roles;
                //column name is the property name, so looking in there
                if (Object.keys(columnRoles).indexOf(name) >= 0) {
                    //setting the index of the column name to the index of the role
                    this.columnIndices[name] = j;
                    break;
                }
            }
        }
    }

    public enumerateObjectInstances(
        options: EnumerateVisualObjectInstancesOptions
    ): VisualObjectInstance[] | VisualObjectInstanceEnumerationObject {
        return VisualSettings.enumerateObjectInstances(this.settings || VisualSettings.getDefault(), options);
    }
}