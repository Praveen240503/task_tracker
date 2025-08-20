// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule, NgForm } from '@angular/forms';
// @Component({
//   standalone: true,
//   selector: 'app-contact-form',
//   imports: [CommonModule, FormsModule],
//   templateUrl: './home.html',
//   styleUrl: './home.scss'
// })
// export class Home {
//   submit(f: NgForm) {
//     if (f.invalid) return;
//     console.log('TD submit:', f.value);
//   }
// }
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-contact-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  submissions: { name: string; email: string; message: string }[] = [];

  submit(f: NgForm) {
    if (f.invalid) return;

    // Push the current form value into the table
    this.submissions.push({ ...f.value });

    // Reset the form after submission
    f.resetForm();
  }
}
