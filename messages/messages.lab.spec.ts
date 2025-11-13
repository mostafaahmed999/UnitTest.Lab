import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessagesForLab } from './messages.lab';
import { MessageService } from '../../services/message/message.service';
import { By } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';

describe("message component (for lab) testing:", () => {

  let component: MessagesForLab;
  let fixture: ComponentFixture<MessagesForLab>;
  let service: MessageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MessagesForLab], 
      providers: [MessageService,provideZonelessChangeDetection()]
    });

    fixture = TestBed.createComponent(MessagesForLab);
    component = fixture.componentInstance;
    service = TestBed.inject(MessageService);
  });

  it("expect component template to be empty", () => {
    fixture.detectChanges();
    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector("#container")).toBeNull();
  });

  it("then expect div.msg to have the messages after setting it", () => {
    service.messages.push(
        { id: 1, message: "Test Message" },
        { id: 2, message: "Test Message2" });
    fixture.detectChanges();

    let msgElement = fixture.debugElement.query(By.css("div.msg"));
    expect(msgElement).not.toBeNull();
    expect(msgElement.nativeElement.textContent).toContain("Test Message");
  });

});
